---
layout: page
wide: true
calendar: true
analytics: true
title: Suggested Readings
parent: {url: /Teaching/Teaching.html}
sections:
  ltt: {title: Logic, icon: crow}
  ct: {title: Category Theory, icon: kiwi-bird}
  cl: {title: Categorical Logic, icon: heart}
  phil: {title: "Language, Semiotics, Cultural Anthropology", icon: mortar-pestle}
  stuff: {title: Mathematical Readings, icon: carrot}
  misc: {title: Mathematical Stories, icon: fish}
permalink: /Read/Read.html
---

This webpage gathers a bit of material and is designed for bachelor and master students who want to have a first encounter with **category theory** and **logic**. It also contains a selection of other amusements in a variety of related topics.

The biggest advantage of this webpage with respect to a much more ambitious project like the **[nLab](https://ncatlab.org/nlab/show/HomePage)** is its incompleteness. A lot of information is very often the same as too much information, especially for a very young student. In this sense, the point of view that I try to offer is both a *bias* and an *opportunity*.

The sections below are fairly independent of each other with the exception of [Categorical Logic](#cl), which should not be browsed without a *basic* knowledge of Category Theory. The meaning of the word *basic* is clarified at the beginning of the [Category Theory](#ct) section.

Sometimes links might be broken, please (do not?) contact me if they stop working. This page will never find its final version, and will be a *never ending work in progress*. If you like any of these topics, and you want to get in touch with me, just [drop me a line](mailto:{{ site.data.profile.email }})!

<div id="contents" markdown="1">

{% include reading-heading.html section="ltt" %}

{% include reading-topic.html id="mathematical-logic" title="Mathematical Logic" %}

Defining (mathematical) logic is too ambitious and very far from the general aim of this webpage. Students are generally introduced to the fragment of mathematical logic that is mostly studied in their department. As already stated above, this is both a limitation and an opportunity. Yet a mature researcher, or a student who wants to become a mature researcher, should be able to navigate the map of logic, being aware of its countries and their leaders. In order to *restrain* (which is very different from *avoid*) the consequences of the *[no true Scotsman fallacy](https://en.wikipedia.org/wiki/No_true_Scotsman)*, a first approach to this understanding should always be historical. For this purpose I suggest having a look at the book series below.

{% include resources.html items=site.data.readings.logic_history icon="ice-cream" %}

It is absolutely impossible to read such an encyclopaedia in its entirety. Its value is to relativize the areas of classical logic and to introduce the reader to some topics. Once one has some vague idea of the historical development of logic, it's time to study.

The two books below are humongous attempts to cover all the possible knowledge in Logic. One can use them as references, or sources of new references.

{% include resources.html items=site.data.readings.open_logic icon="lightbulb" %}

For the sake of these suggested readings, we will call logic the culture that emerged in continuity with the so-called crisis of foundations (of mathematics) at the end of the 19th century. As a general statement, it is safe to say that a very first introduction to (mathematical) logic can start with first order logic and some semi-naive set theory.

This choice comes with a bias. Readers who come from a more computer scientific background might prefer to start from other cultural humus, e.g. the tradition due to Martin-Löf in the 80s. Personally, I value history of science and I think it is good practice to familiarise oneself with the relevant pillars that set the motivation for what we study and try to understand nowadays. Also, FOL can largely be understood as a simplified version of witness-based foundations of mathematics.

</details>

{% include reading-topic.html id="first-order-logic-and-basic-set-theory" title="First order logic and basic set theory" %}

{% include resources.html items=site.data.readings.first_order icon="lightbulb" %}

One book sits very close to my heart, and should be taken as an example of an original thinker and a bridge between (classical) logic and more categorical approaches. It’s hard to recommend it as a necessity at this stage of these suggested readings. It’s even harder to not mention it.

{% include resources.html items=site.data.readings.foundations icon="lightbulb" %}

Once the basics are settled, one can be introduced to other more specific topics of Logic.

</details>

{% include reading-topic.html id="proof-theory" title="Proof Theory" %}

{% include resources.html items=site.data.readings.proof_theory icon="lightbulb" %}

</details>

{% include reading-topic.html id="foundational-aspects-of-type-theory" title="Type Theory" %}

{% include resources.html items=site.data.readings.type_theory icon="lightbulb" %}

</details>

{% include reading-topic.html id="model-theory" title="Model Theory" %}

{% include resources.html items=site.data.readings.models icon="lightbulb" %}

</details>

{% include reading-topic.html id="modal-logic" title="Modal Logic" %}

{% include resources.html items=site.data.readings.modal icon="lightbulb" %}

</details>

{% include reading-topic.html id="universal-algebra-in-logic" title="Universal Algebra" %}

{% include resources.html items=site.data.readings.universal_algebra icon="lightbulb" %}

</details>

{% include reading-topic.html id="abstract-logics-and-algebraizability" title="Abstract Logics (and algebraizability)" %}

{% include resources.html items=site.data.readings.abstract_logics icon="lightbulb" %}

</details>

{% include reading-topic.html id="set-theory-and-mereology" title="Set theory (and Mereology)" %}

{% include resources.html items=site.data.readings.set_theory icon="lightbulb" %}

</details>

{% include reading-topic.html id="miscellanea" title="Miscellanea" %}

{% include resources.html items=site.data.readings.misc_logic icon="lightbulb" %}

</details>

</details>

{% include reading-heading.html section="ct" %}

{% include reading-topic.html id="ct-introduction" title="Introduction" %}

There exists a plethora of introductions to category theory. Some of them are very famous both for the clarity of their exposition and for their historical importance. Among those one should definitely list the evergreen **Categories for the working mathematician** by Saunders Mac Lane.

Yet I do not consider that book to be the best introduction to the subject for a bachelor student. Instead, the following two references cover the basics of category theory, offering incredible clarity and an enormous amount of examples.

I suggest these two books with the same motto that characterizes this webpage. They go directly to the point, covering only the essential and giving the student a good foundation on which to build future knowledge.

{% include resources.html items=site.data.readings.introductions icon="lightbulb" %}

Once the basic material above is well understood, one can enter in the zoo of category theory *at work* and meet its most different contextualizations. The following two books offer a very classical perspective on several incarnations of category theory.

{% include resources.html items=site.data.readings.perspectives icon="lightbulb" %}

From the point of view of the most recent trends in category theory, both the two books will seem a bit old fashioned, and indeed they are. This does not make them less interesting, or relevant. Also, starting from the most recent trends, ignoring completely the more established ones, does not come without risks.

Notice that I am neglecting on purpose Homotopy theory because it is a very special flavor of category theory that would not fit with the ambition of generality of this list nor with the special taste of its author. That is not the case of locally presentable and accessible categories: in a sense, those offer a theory of *tame* categories and play a relevant role in many fields, ranging from homotopy theory (combinatorial model categories) to abstract model theory (abstract elementary classes).

In my personal experience, Category theory has proven to be a seductive and dangerous field, especially for youngsters. Please avoid the *[Scuttle paradox](https://www.youtube.com/watch?v=4tzs1gncsHM&ab_channel=DisneyFab4Fan)*.

</details>

{% include reading-topic.html id="-formal-category-theory" title="Formal Category Theory" icon="frog" %}

We are all indebted to the Australian school of category theory for the invention of formal category theory. By this term I intend anything related to the topic of enriched categories, 2-categories and bicategories. Unfortunately it is very hard to find good and complete texts on this topic. Luckily, since this page is dedicated to youngsters, I have no ambition of providing a complete reference, and I will try to stay on the basics.

{% include resources.html items=site.data.readings.formal icon="lightbulb" %}

The Australian tradition has various applications. The one that is closest to my heart is the intense study of the properties of the 2-category Cat of locally small categories and functors.

In this fashion, my favorite topic in formal category theory is that of Yoneda structures, that play a relevant role in an abstract treatment of semantic representation of logic. It is almost impossible to provide a concise reference for this topic. I can recommend to start from the following link.

{% include resources.html items=site.data.readings.yoneda icon="lightbulb" %}

</details>

</details>

{% include reading-heading.html section="cl" %}

{% include reading-topic.html id="cl-introduction" title="Introduction" %}

Depending on their background, people tend to identify categorical logic with some of its parts. People from computer science think that categorical logic is a framework that offers a semantics for type theory and λ-calculus, pure mathematicians are mostly aware of topos theory, because of its connection with the rest of mathematics, and finally just not many people are interested in the categorical approach to universal algebra and model theory.

This sad fragmentation of the field is encouraged by the available literature. Most of the books on categorical logic concentrate just on one of the aspects above-mentioned, and a complete source does not exist to my knowledge. While we wait for such a bible to appear, I suggest everyone to start the journey through categorical logic via the historical book below.

{% include resources.html items=site.data.readings.history icon="ice-cream" %}

While the book leaves uncovered almost 50 years of beautiful mathematics, it shows quite strongly that categorical logic is a unified field, where the subjects above melt into a unique discourse. Please, read it slowly and carefully: history is important and we should guard it. Once one has some understanding of what categorical logic is about, these are the books that I suggest to start with.

</details>

{% include reading-topic.html id="universal-algebra" title="Universal algebra" %}

{% include resources.html items=site.data.readings.algebra icon="lightbulb" %}

</details>

{% include reading-topic.html id="theoretical-computer-science" title="Theoretical Computer Science" %}

{% include resources.html items=site.data.readings.computing icon="lightbulb" %}

</details>

{% include reading-topic.html id="topos-theory" title="Topos theory" %}

Topos theory is *the elephant in the room* of categorical logic. An elephant transformed into a Behemoth from the mythological narrative that surrounds the most technical aspects of the topic. Despite its over-sensationalisation, topos theory is really, just, absolutely, beautiful. I only recommend not indulging too much in juvenile romanticisms, and instead, sitting down to study it like any other topic — with patience and devotion. Do not expect to absorb the topic in less than a full year of study. For geometers, give a chance to its logical aspects. For logicians, listen to the story that geometers have to tell. The best topos theorists are by far those who manage to have both points of view.

It is not easy to decide where to start one's journey into topos theory. My recommendation will be the following. Start from the two sources below, and if you are very fluent with category theory, do check out the third. Then (and only then) start reading the Elephant, *until it sticks*.

{% include resources.html items=site.data.readings.toposes icon="lightbulb" %}

</details>

{% include reading-topic.html id="categorical-model-theory" title="Categorical Model Theory" %}

{% include resources.html items=site.data.readings.model_theory icon="lightbulb" %}

</details>

{% include reading-topic.html id="selected-papers" title="Selected papers" %}

A lot of very good mathematics does not lie in a book yet. This very short subsection lists some very good papers.

{% include resources.html items=site.data.readings.selected icon="lightbulb" %}

<div class="centred"><img src="https://media.giphy.com/media/oyys1ZScz5bKE/giphy.gif" width="500" height="290" alt=""></div>

</details>

</details>

{% include reading-heading.html section="phil" %}

{% include reading-topic.html id="philosophy-of-language-and-analytic-philosophy" title="Philosophy of Language and Analytic Philosophy" %}

{% include resources.html items=site.data.readings.philosophy icon="ice-cream" %}

</details>

{% include reading-topic.html id="semiotics" title="Semiotics" %}

{% include resources.html items=site.data.readings.semiotics icon="ice-cream" %}

</details>

{% include reading-topic.html id="cultural-anthropology" title="Cultural Anthropology" %}

{% include resources.html items=site.data.readings.cultural_anthropology icon="ice-cream" %}

</details>

</details>

{% include reading-heading.html section="stuff" %}

{% include resources.html items=site.data.readings.mathematics icon="ice-cream" %}

</details>

{% include reading-heading.html section="misc" %}

{% include resources.html items=site.data.readings.stories icon="ice-cream" %}

</details>

</div>

<div class="centred"><img src="https://media.giphy.com/media/jay84kEMtZ2kU/giphy.gif" width="480" height="350" alt=""></div>
