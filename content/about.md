---
layout: page
title: About
back: index.html
analytics: true
permalink: /About.html
---

{% assign person = site.data.profile %}

I am an *[{{ person.position }}]({{ person.staff }})* in the [Logic Group]({{ person.logic_group }}) at the {{ person.department_full }} of the *{{ person.university_en }}*. Our research group runs the **[{{ person.programme }}]({{ person.programme_url }})**.

My **[research](Research/Research.html)** interests are in {{ person.interests }}. You can check out my *[research](Research/Research.html)*, or my *[supervision](Supervisor/Supervisor.html)*. {% include research-interests.html prefix="Research/" %}

**Keywords:** doctrines, topoi, sketches, accessible and locally presentable categories, syntax-semantics dualities, categorical semantics of type theory, 2-topoi, Yoneda structures, lax-idempotent monads, Kan injectivity, categorical approaches to geometry and topology.

You can catch me **teaching** in our {{ person.programme }} one of the courses below.

{% include about-courses.html %}

By **background** I am a pure mathematician. Educated in Pisa (11/16). PhD in Brno (17/20) under the guidance of [Jiří Rosický](<https://en.wikipedia.org/wiki/Jiří_Rosický_(mathematician)>). Postodctoral positions held in Prague (20/21), Stockholm (22/23) and Gothenburg (23/24).

My surname is *Di Liberti*, it is not *di Liberti* or *Diliberti*. The first letter of my surname is D, not L.

{% include quote.html url="https://www.youtube.com/watch?v=5agGkD5G1w0&t" %}

They sought it with thimbles, they sought it with care;<br>
They pursued it with forks and hope;<br>
They threatened its life with a railway-share;<br>
They charmed it with smiles and soap.
{: .centred}
