---
layout: course
course: category-theory
title: Category Theory
browser_title: CT
permalink: /Teaching/Teaching Gothenburg/CT/permanent/CTpermanent.html
columns: {number: '', title: Title, materials: Material, reference: Reference}
number_suffix: .
lectures:
  - title: Categories, functors, natural transformations.
    materials:
      - exercises: L1/E1.pdf
      - notes: L1/L1.pdf
      - video: https://www.youtube.com/watch?v=Nmb8OsYCGFw&feature=youtu.be
    reference: Lei, Chap. 1.
  - title: Limits, colimits, monos and epis.
    materials:
      - homework: L2/H.pdf
      - exercises: L2/E2.pdf
      - notes: L2/L2.pdf
      - video: https://youtu.be/pFPjjg4sV-Q
    reference: Lei, Chap. 5.
  - title: Adjunctions.
    materials:
      - exercises: L3/E3.pdf
      - notes: L3/L3.pdf
      - video: https://youtu.be/aeG1zGKGVq4
    reference: Lei, Chap. 2.
  - title: 'Prolegomena ad Yoneda: Posets.'
    materials:
      - video: https://youtu.be/PvRVGGASINU
    sources:
      - notes: L4/CTposets.pdf
  - title: 'Yoneda: Presheaves, representability, embedding.'
    materials:
      - exercises: L5/E5.pdf
      - notes: L5/L5.pdf
      - video: https://youtu.be/6I5gmZhctSA
    reference: Lei, Chap. 4.
  - title: 'Interactions: Yoneda, adjunctions and limits.'
    materials:
      - homework: L6/H.pdf
      - exercises: L6/E6.pdf
      - notes: L6/L6.pdf
      - video: https://youtu.be/ALOc9Jm_6fo
    reference: Lei, Chap. 6.
  - title: 'Prolegomena ad Monads and Kan: Posets.'
    materials:
      - exercises: L7/E7.pdf
      - notes: L7/L7.pdf
      - video: https://youtu.be/ORhBZB95i9o
  - title: Monads.
    materials:
      - exercises: L8/E8.pdf
      - video: https://youtu.be/f2-kAN03h7U
    reference: Rie, Chap. 5.
  - title: Kan Extensions (and adjoint functor theorem).
    materials:
      - exercises: L9/E9.pdf
      - notes: L9/L9.pdf
      - video: https://youtu.be/Ew-fxBrOrQo
    reference: Rie, Chap. 6.
  - title: Monoidal (closed) categories and enrichments.
    sources:
      - notes: https://emilyriehl.github.io/files/cathtpy.pdf
        label: Chap. 3.
bibliography:
  - text: '[Basic Category Theory](https://arxiv.org/abs/1612.09375) by *Tom Leinster.*'
  - text: '[Category Theory in Context](http://www.math.jhu.edu/~eriehl/context.pdf) by *Emily Riehl.*'
  - text: Further [readings](https://diliberti.github.io/Read/Read.html).
---

**Info.** 10(-11?) lectures of 90 minutes each.

Lectures are decorated by additional material. Click on the {% include icon.html name="dumbbell" %} for an <u>exercise sheet</u> that will help you to familiarise with the subject, this document also contains a <u>very synthetic summary</u> of the lecture. Check out {% include icon.html name="note-sticky" %} for some <u>lecture notes</u>, and {% include icon.html name="video" %} for a pre-recorded <u>video</u> of the lecture. Finally, the {% include icon.html name="person-skating" %} will open one of the two <u>graded homework</u>. Notice that the exercise sheets are not graded and completely optional, they are meant to offer a playground to familiarise with the topic.

{% include lectures.html %}

**Audience.** The course is open to bachelor and master students. The audience is expected to have attended (the equivalent of) an introductory course in at least two of the following topics: general topology, algebraic topology, group theory, module theory, universal algebra, model theory.

**Syllabus.** Categories, functors, natural transformations. Limits and Colimits. Adjunctions. Toy Category Theory: posets. Yoneda: Presheaves, representability, Yoneda embedding. Monads. Kan extentions. Towards enriched categories: monoidal (closed) categories and enrichments.

**Exam.** The exam comprises of two homework ({% include icon.html name="person-skating" %}) (25%+25%) and an oral examination (50%). Each of these three parts of the exam is graded from 1 to 10. The student's final mark will be **U** is the weighted mean is strictly below 5, **G** if the weighted mean is between 5 and 7, **VG** if the weighted mean is strictly above 7.

**Bibliography.**

{% include resources.html items=page.bibliography icon="book" %}

{% include icon.html name="exclamation-triangle" %} In my personal experience, Category theory has proven to be a seductive and dangerous field, especially for youngsters. Please avoid the <span class="underline">*[Scuttle paradox](https://www.youtube.com/embed/4tzs1gncsHM)*</span>.
