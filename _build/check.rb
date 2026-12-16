# Run after the Jekyll build. A failure prevents deployment.
require 'yaml'
require 'cgi'
require 'uri'
require 'fileutils'
require 'digest'

Dir.chdir(File.expand_path('..', __dir__))
root = Dir.pwd
site = File.expand_path(ARGV.shift || '_site')
abort "Build the site first. Cannot find #{site}/index.html" unless File.file?("#{site}/index.html")

Dir.chdir('_stage')

def read_yaml(path)
  raw = File.read(path, encoding: 'UTF-8')
  raw = raw.split(/^---\s*$/, 3)[1] unless path.end_with?('.yml')
  abort "Missing YAML in #{path}" unless raw
  YAML.safe_load(raw)
rescue Psych::Exception => e
  abort "#{path} — #{e.message}"
end

def duplicates(entries)
  entries.compact.group_by(&:itself).select { |_, v| v.size > 1 }.keys
end

errors = []
data = Dir['_data/*.yml'].to_h { |path| [File.basename(path, '.yml'), read_yaml(path)] }
docs = Dir['content/**/*.md', 'courses/*.md', 'courses/*/*.md', 'index.html', 'Editor/*.html']
pages = docs.to_h { |path| [path, read_yaml(path)] }
urls = pages.map { |path, page| page['permalink'] || "/#{path}" }
duplicates(urls).each { |url| errors << "Repeated page URL #{url}" }
urls.each { |url| errors << "Missing page #{url}" unless File.file?(File.join(site, url)) }

# Catch a typo that would otherwise hide a project from its subject.
areas = pages.fetch('content/projects.md').fetch('areas')
Dir['_projects/*.md'].each do |path|
  project = read_yaml(path)
  errors << "Unknown area in #{path}" unless areas.key?(project['area'])
  errors << "Missing title in #{path}" if project['title'].to_s.empty?
  errors << "Missing numeric order in #{path}" unless project['order'].is_a?(Integer)
end
pages.fetch('content/library.md').fetch('books').each do |subject, books|
  books.each do |book|
    errors << "Invalid library record in #{subject}" if book['title'].to_s.empty? || book['by'].to_s.empty?
    unless book['copies'].is_a?(Integer) && book['copies'].positive?
      errors << "Check copies for #{book['title']}"
    end
  end
end

levels = pages.fetch('content/supervision.md').fetch('groups').keys
people = data['supervision']
ids = people.map { |row| row['id'] }.compact
duplicates(ids).each { |id| errors << "Repeated supervision id #{id}" }
people.each do |row|
  errors << "Unknown level for #{row['student']}" unless levels.include?(row['level'])
  %w[student title degree institution].each do |key|
    errors << "Missing #{key} in #{row['student']} / #{row['title']}" if row[key].to_s.empty?
  end
end

programmes = pages.values.map { |p| p['programme'] }.compact
statuses = pages.fetch('content/research/research.md')['sections'].flat_map { |s| s.fetch('statuses') }
duplicates(statuses).each { |s| errors << "Status #{s} selected by two sections" }
papers = data['papers']
duplicates(papers.map { |p| p['arxiv'] }).each { |id| errors << "Repeated arXiv identifier #{id}" }
papers.each_with_index do |p, i|
  label = p['title'] || p['supervision'] || "papers.yml entry #{i + 1}"
  errors << "Missing paper title for #{label}" unless p['title'] || p['supervision']
  errors << "Unknown supervision id #{label}" if p['supervision'] && !ids.include?(p['supervision'])
  ref = p['status'] == 'reference'
  errors << "Unknown status for #{label}" unless ref || statuses.include?(p['status'])
  errors << "Reference missing a programme for #{label}" if ref && !p['programmes']
  if !ref || p['month']
    errors << "Use YYYY-MM for #{label}" unless p['month'].to_s.match?(/\A\d{4}-(0[1-9]|1[0-2])\z/)
  end
  errors << "Quote the arXiv number for #{label}" if p['arxiv'] && !p['arxiv'].is_a?(String)
  (p['programmes'] || {}).each do |name, role|
    errors << "Unknown programme or role for #{label}" unless programmes.include?(name) && %w[main related].include?(role)
  end
end

catalogue = data['courses'].map { |c| c['id'] }
duplicates(catalogue).each { |id| errors << "Repeated course id #{id}" }
editions = []
pages.each do |path, p|
  next unless p['layout'] == 'course'
  id, year = p.values_at('course', 'year')
  errors << "Unknown course id in #{path}" unless catalogue.include?(id)
  errors << "Use a numeric four-digit year in #{path}" if year && !(year.is_a?(Integer) && year.between?(1000, 9999))
  errors << "Expected a permalink under /Teaching/ in #{path}" unless p['permalink'].to_s.start_with?('/Teaching/')
  editions << [id, year]
  (p['lectures'] || []).each_with_index do |row, i|
    %w[materials supplements sources].each do |key|
      (row[key] || []).each do |item|
        kinds = item.keys - ['label']
        unless kinds.size == 1 && data['materials'].key?(kinds.first)
          errors << "Unknown material in #{path}, lecture #{i + 1} — #{kinds.join(', ')}"
        end
      end
    end
  end
end
duplicates(editions).each { |id, year| errors << "Duplicate edition of #{id} #{year || 'permanent'}" }

# Check files even when no current course links to them.
archive = read_yaml(File.join(root, '_build/teaching-paths.yml'))
# Verify the original list of addresses even if an unlinked file is renamed in the map.
original = "e614e8450224fcb2f6091daa16b42ea648c9ad12657ff1f7a7041be90bf35afd"
unless Digest::SHA256.hexdigest(archive.values.flatten.sort.join("\n")) == original
  errors << 'The 261 historical teaching addresses have changed. Check _build/teaching-paths.yml.'
end
archive.each do |source, paths|
  paths.each do |path|
    result = File.join(site, path)
    unless File.file?(result) && FileUtils.compare_file(File.join(root, source), result)
      errors << "Missing or incorrect teaching file #{path}"
    end
  end
end

# Protect bookmarked pages and static files even if navigation changes.
File.readlines(File.join(root, '_build/original-paths.txt'), chomp: true).each do |path|
  errors << "Missing original path #{path}" unless File.file?(File.join(site, path))
end

checked = 0
html = Dir.glob('**/*.html', base: site).to_h { |path| [path, File.read(File.join(site, path))] }
html.each do |path, body|
  ids = body.scan(/\sid="([^"]+)"/).flatten
  duplicates(ids).each { |id| errors << "Duplicate anchor #{path}##{id}" }
  body.scan(/\s(?:href|src|srcset|data-hover)=["']([^"']*)["']/i).flatten.each do |attr|
    link = CGI.unescapeHTML(attr).strip
    link = link.sub(%r{\Ahttps?://diliberti\.github\.io/}i, '/')
    next if link.match?(%r{\A(https?://|mailto:|tel:|//)}i)
    if link.empty? || link.match?(/\A[a-z][a-z0-9+.-]*:/i)
      errors << "#{path} — empty or malformed link #{link.inspect}"
      next
    end
    file, fragment = link.split('#', 2)
    file = URI::DEFAULT_PARSER.unescape(file.to_s.sub(/\?.*/, ''))
    dest = file.empty? ? path : File.expand_path(file, File.dirname("/#{path}")).delete_prefix('/')
    dest = "#{dest}/index.html".delete_prefix('/') if file.end_with?('/')
    checked += 1
    unless File.file?(File.join(site, dest))
      errors << "#{path} — missing file #{dest}"
      next
    end
    if html[dest] && fragment && !fragment.empty? && !html[dest].include?(%Q(id="#{URI::DEFAULT_PARSER.unescape(fragment)}"))
      errors << "#{path} — missing anchor #{link}"
    end
  end
end
abort errors.uniq.join("\n") unless errors.empty?
puts "Checked #{html.size} pages, #{papers.size} research entries, #{editions.size} course pages and #{checked} local references."
puts "Verified #{archive.values.flatten.size} original teaching addresses against their source files."
