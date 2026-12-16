---
layout: page
wide: true
analytics: true
title: Suggested Readings
browser_title: Read
sections:
  ct: {title: Category Theory, icon: kiwi-bird}
  cl: {title: Categorical Logic, icon: heart}
  ltt: {title: Logic and foundational aspects of Type Theory, icon: crow}
  phil: {title: Philosophy of Language, icon: mortar-pestle}
  misc: {title: Mathematical Stories, icon: fish}
  stuff: {title: Mathematical Readings, icon: carrot}
permalink: /Read/Read.html
---

Most of my research focuses on **category theory** and **categorical logic**. This webpage gathers a bit of material and is designed for <u>bachelor and master students</u> that want to have a first encounter with these topics.

{% include reading-contents.html %}

The biggest advantage of this webpage with respect to a much more ambitious project like the **[nlab](https://ncatlab.org/nlab/show/HomePage)** is its incompleteness. Especially for a very young student a lot of information is very often the same as too much information. In this sense, the point of view that I try to offer is both a *bias* and an *opportunity*.

The sections below are fairly independent with the exception of the one on Categorical Logic, which should not be browsed without a *basic* knowledge of Category Theory. The meaning of the word *basic* is clarified at the beginning of the CT section.

Sometimes links might be broken, please (do not?) contact me if they stop working. This page will never find its final version, and will be a *never ending work in progress*. If you like any of these topics, and you want to get in touch with me, just **drop me a line**!

<div class="centred"><img src="https://media.giphy.com/media/jay84kEMtZ2kU/giphy.gif" alt=""></div>

{% include reading-heading.html section="ct" %}

There exists a plethora of introductions to category theory. Some of them are very famous both for the clarity of their exposition and for their historical importance. Among those one should definitely list the evergreen **Categories for the working mathematician** by Saunders MacLane.

Yet I do not consider that book to be the best introduction to the subject for a bachelor student. Instead, the following two references cover the basics of category theory, offering incredible clarity and an enormous amount of examples.

I suggest these two books with the same motto that characterize this webpage, they go directly to the point, covering only the essential and giving the student a good foundation on which to build future knowledge.

{% include resources.html items=site.data.readings.introductions icon="lightbulb" %}

Once the basic material above is well understood, one can enter in the zoo of category theory *at work* and meet its most different contextualizations. The following two books offer a very classical perspective on several incarnations of category theory.

{% include resources.html items=site.data.readings.perspectives icon="lightbulb" %}

From the point of view of the most recent trends in category theory, both the two books will seem a bit old fashioned, and indeed they are. This does not make them less interesting, or relevant. Also, starting from the most recent trends, ignoring completely the more established ones, does not come without risks.

Notice that I am neglecting on purpose Homotopy theory because it is a very special flavor of category theory that would not fit with the ambition of generality of this list nor with the special taste of his author. That is not the case of locally presentable and accessible categories: in a sense, those offer a theory of *tame* categories and play a relevant role in many fields, ranging from homotopy theory (combinatorial model categories) to abstract model theory (abstract elementary classes).

In my personal experience, Category theory has proven to be a seductive and dangerous field, especially for youngsters. Please avoid the *[Scuttle paradox](https://www.youtube.com/watch?v=4tzs1gncsHM&ab_channel=DisneyFab4Fan)*.

#### {% include icon.html name="frog" %} Formal Category Theory

We are all indebted with the Australian school of category theory for the invention of formal category theory. By this term I intend anything related to the topic of enriched categories, 2-categories and bicategories. Unfortunately it is very hard to find good and complete texts on this topic. Luckily, since this page is dedicated to youngsters, I have no ambition of providing a complete reference, and I will try to stay on the basics.

{% include resources.html items=site.data.readings.formal icon="lightbulb" %}

The Australian tradition has various applications, the one that is closest to my heart is the intense study of the properties of the 2-category Cat of locally small categories and functors.

In this fashion, my favorite topic in formal category theory is that of Yoneda structures, that play a relevant role in an abstract treatment of semantic representation of logic. It is almost impossible to provide a concise reference for this topic, I can recommend to start from the following link.

{% include resources.html items=site.data.readings.yoneda icon="lightbulb" %}

{% include reading-heading.html section="cl" %}

Depending on their background, people tend to identify categorical logic with some of its parts. People from computer science think that categorical logic is a framework that offers a semantic for type theory and λ-calculus, pure mathematicians are mostly aware of topos theory, because of its connection with the rest of mathematics, and finally just not many people are interested in the categorical approach to universal algebra and model theory.

This sad fragmentation of the field is encouraged by the available literature. Most of the books on categorical logic concentrate just on one of the aspects above-mentioned, and a complete source does not exist to my knowledge. While we wait for such a bible to appear, I suggest everyone to start the journey trough categorical logic via the historical book below.

{% include resources.html items=site.data.readings.history icon="ice-cream" %}

While the book leaves uncovered almost 50 years of beautiful mathematics, it shows quite strongly that categorical logic is a unite field, where the subjects above melt into a unique discourse. Please, read it slowly and carefully: history is important and we should guard it. Once one has some understanding of what categorical logic is about, these are the books that I suggest to start with.

#### Universal algebra

{% include resources.html items=site.data.readings.algebra icon="lightbulb" %}

#### Theoretical Computer Science

{% include resources.html items=site.data.readings.computing icon="lightbulb" %}

#### Topos theory

Topos theory is *the elephant in the room* of categorical logic. An elephant transformed into a Behemoth from the mithological narrative that sorrounds the most technical aspects of the topic. Despite its over-sensationalisation, topos theory is really, just, absolutely, beautiful. I only reccomend not indulging too much in juvenile romanticisms, and instead, sitting down to study it like any other topic — with patience and devotion. Do not expect to absorb the topic in less than a full year of study. For geometers, give a chance to its logical aspects. For logicians, listen to the story that geometers have to tell. The best topos theorists are by far those who manage to have both points of view.

It is not easy to decide where to start one's journey into topos theory. My reccomendation will be the following. Start from the two souces below, and if you are very fluent with category theory, do check out the third. Then (and only then) start reading the Elephant, *untill it sticks*.

{% include resources.html items=site.data.readings.toposes icon="lightbulb" %}

#### Categorical Model Theory

{% include resources.html items=site.data.readings.model_theory icon="lightbulb" %}

#### Selected papers

A lot of very good mathematics does not lie in a book yet, this very short subsection lists some very good papers.

{% include resources.html items=site.data.readings.selected icon="lightbulb" %}

<div class="centred"><img src="https://media.giphy.com/media/oyys1ZScz5bKE/giphy.gif" alt=""></div>

{% include reading-heading.html section="ltt" %}

#### (Mathematical) Logic

Defining (mathematical) logic is too ambitious and very far for the general aim of this webpage. Students are generally introduced to the fragment of mathematical logic that is mostly studied in their department. As already stated above, this is both a limitation and an opportunity. Yet a mature researcher, or a student that wants to become a mature researcher, should be able to navigate the map of logic, being aware of its countries and their leaders. In order to *restrain* (which is very different from *avoid*) the consequences of the *[no true Scotsman fallacy](https://en.wikipedia.org/wiki/No_true_Scotsman)*, a first approach to this understanding should always be historical. For this purposes I suggest to give a look to the book series below.

{% include resources.html items=site.data.readings.logic_history icon="ice-cream" %}

It is absolutely impossible to read entirely such an encyclopedia, its value is to relativize the areas of classical logic and to introduce the reader to some topics. Once one has some vague idea of the historical development of logic, it's time to study. The book below is a soft but extremely comprehensive introduction to many fields and subfields of logic.

{% include resources.html items=site.data.readings.open_logic icon="lightbulb" %}

Finally, let me focus on those fields that are better known to myself, namely: Model theory and Set theory.

{% include resources.html items=site.data.readings.set_theory icon="lightbulb" %}

#### Proof Theory

{% include resources.html items=site.data.readings.proof_theory icon="lightbulb" %}

#### Foundational aspects of Type Theory

{% include resources.html items=site.data.readings.type_theory icon="lightbulb" %}

{% include reading-heading.html section="phil" %}

{% include resources.html items=site.data.readings.philosophy icon="ice-cream" %}

{% include reading-heading.html section="misc" %}

{% include resources.html items=site.data.readings.stories icon="ice-cream" %}

{% include reading-heading.html section="stuff" %}

{% include resources.html items=site.data.readings.mathematics icon="ice-cream" %}
