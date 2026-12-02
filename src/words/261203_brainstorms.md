---
tags: 'posts'
title: 'What am I actually making?'
date: 2026-12-03
---
# A brainstorm about generative art projects.
(but in public)

I'm not 100% sure why this gets posted here, instead of just sitting in the repo. I want to force myself to make clearer words, in a way where they make sense, not just to me. (but, also, maybe someone runs into this and gets excited or wants to talk about it, or make things together. Deeply unlikely, given that I do not intend to promote this in any way.)

## Artist/development statement?
I have spent a lot of time (SO much time) just thinking, daydreaming about making art (though, here, I just want to talk about generative art, physical things go a different path) and just not finding a way to make space for it. Now, it is finally _urgent_, and it has me thinking about... dreams and daydreams, paths and obsessions, and where things meet.

What do I care about? What are these things that I keep coming to back, and back again, in art, in music, in film, in everyday observation? So. A list.
- birds. it's always [birds](https://flowerses.gay/words/firstbirds/), I always come back to them. yes, yes, starlings and their murmurations, but just flocks in general; pigeons, ducks, sparrows, swallows, anything. The movement, coordination and communication, the shapes and sounds and swells and falls. there is so much I want to do here - math- and physics-based sims, agents and fragment shaders, density distributions, 2d and 3d spaces and mappings. but all of it is movement, movement, movement.
- moss, lichen, things that grow and change. (yes, plants too, but that, I feel, drags me away from a more interesting, focused core). a slower, more minimal approach, and yet connected
- water - ripples, caustics (oh caustics) and anything and everything. I'm a bit afraid of the complexity of physics here, but there should be less intimidating avenues of entry
- erosion. I think about this, like with birds, all the time. it's another slowing down time and process, and smaller, gradual change in contrast with what water forces on us. This can be as simple and basic as possible, but then get needlessly complex (affectionate/enthusiastic).
- noise and loss. loss of signal, packet loss, and how systems change/recover/mutate/fall apart when loss of signal enters into the equation. This has, I think, been a driving throughline to all my thoughts on future projects. Like, yes, modelling a cool starling murmuration is exciting and would bring joy. but. what, then, happens when the nearest-neighbor communication gets unstable, or breaks down? are there moments/parameter sets where entirely new flocks split off because of noise and signal loss? what shapes does this make? I think this slides SO neatly into my other points above that it almost ties a neat bow on top. (feels, almost too neat. and yet, not really too too explored, though I need to read more and more papers and books, if I want to tackle this in the way that seems coherent and exciting)

There's also other things in that group, but this has, so far, kind of crystallized together. To be kinda thorough/have some record for when I am flailing:
- dance. I thought dance would be in the upper bit, but I am not sure I know what to do with it yet
- explicitly sharp, mathematical, geometric play. there's a lot here, and I just don't know where I'd like to go. I think these might be fun sketches sometimes, when an idea strikes, but not the primary path that pulls me.
- music. however obsessed with music I am, I don't think I want to do it in a generative art/code kind of way. it should either be deliberate, composed, or physical/analogue explorations. I do think, tho, that there will be place for working with music (and generative sound) alongside a lot of the pieces above, and that could be very cool
- glitch stuff. It is an aesthetic I like, but it is, atm, just an aesthetic, I don't really have anything I want to dive deep into, nothing that gives me feelings. it could be an interesting aesthetics layer on some projects (but don't overdo it, unless something clicks really well). or. maybe I am wrong. maybe this does follow neatly from the loss of signal/compression/substrate?
- CV and interactivity. again, not a through-line, but an interesting addition to others. A clarity of direction here is that I have very clear ideas about actually working towards installations/interactive pieces, but while some concepts are in place in my head, there's a long path to get to them. So no rushing. A possible earlier avenue here is CV + prerecorded video, mapping spaces and building depth, to layer animation over. (videos from the cabin, of the sea and clouds and rain. Separate out foreground and background layers, then fly birds in, out, between, over and under?)

## Starting from scratch: tooling, setup and deliberate practice
I've made so many forays into generative art over the last (fuck, 2 decades?) and kept falling off of the train (because of work, of bad brain or feelstimes, because the interest waned, or something got suddenly hard). And while I could do the familiar and work with processing or p5.js, or dive into python, the core here needs to be interesting enough to keep me challenged while I rebuild muscles/build the scaffolding/get comfortable (so, something new), be approachable enough, with a decent community, so that when I struggle with obscure technical details, there's places to look and people to ask, be stable and performant enough for the kind of overly ambitious simulationey stuff I am thinking about.

I've, in the past months, experimented with a number of things. I was really hopeful for Haskell, but I just could not find a comfortable enough way to do everything I was interested in. Quill/Clojure was kind of the same, I just could never find a place where I was comfortable or excited enough to do it.

The final two choices ended up being Rust/Nannou and openFrameworks. Even though rust was a much more exciting option, after almost two months of messing around, I just do not think nannou is in a place that will be fun for me, setting up things really ended up being like pulling teeth.

so. openFrameworks it is.

### an aside: how does a piece of generative art look? how do I share and display it?
While still images can be incredibly good and exciting, the thing I care about is animation and video. I want pieces that live, breathe, move, make noise (and maybe even react. more on that in the explorations). This means I have to either make a decision or build towards both of the possible paths:
1) sketch/project video in "real" time is preview-only, and every piece, once finished, gets actually rendered (per-frame screenshots -> ffmpeg cobbling it together into a video). this is ideal for posting/sharing, for websites or instagram or discord or whathaveyou. For showing in a meatspace too, tbh. (hey. uh. hmmmm. compression and lossy results into lossy results. is this anything? does this become part of the actual result instead of just a side-effect?)
2) actually rendering video in real time. There is a path towards both live performance and reactive art here that I find very exciting. I don't think this should be a priority, but it should be an exploration during early exercises

the current plan is to just stick to 1) as a primary thing, and make small small inroads towards 2)
(additionally, 2) gets kind of complicated with my choice of linux (and wayland specifically) as my only dev environment. Wayland and openFrameworks have some issues, and it might be smart to just go from sway to i3 and X11 for this, if it becomes a thing. Also, this brings up a question of gpus, drivers and, if working on reactive stuff, actual environments to reproduce it (do I need to look at NixOs again?). This set of thoughts goes maybe into the media art conservation bucket, not here.)

### another aside: randomness, seeds and reproducibility/determinism
A thing I always think about when setting up projects, but never end up doing. I would like a part of this initial scaffolding to take this into account.
Same seed giving same frames is not as straightforward. So, ensuring that the same seed always produces the same distribution (I need to refresh my theory here) is one of the steps, and then I also need to be careful not to rely on any kind of timing from the code - ensure all videos (and images) are generated based on explicit frame numbers (see 1) above). Finally, since I do want to play with fragment shaders this time around, I need to be careful about, and learn more about GPU operations, and what is and is not guaranteed to be ordered.
A thing to also look at is how various noise generators interact with seeds and how deterministic their results are, whenever I use one.

But also. This might be a trap? If I find myself spending days on this,I should drop it and figure it out when I DO need it.

(days later) I think this feels like a trap. Maybe do the MINIMAL setup for getting this, and drop it in favor of making pretty pictures/animations faster.

### oF quirks, building a scaffold
Going back to a compiled language will be interesting, and I have not done *real* C++ in a very long time. I will fall into traps, lose time on dumb issues and just struggle a bit more. This is fine. However, I think that I can reduce some of that struggle by starting a bit smart.

Step 0: make a plan (this document, continued in more detail in the repo, linked below). brainstorm things, talk to people, do a bit of reading

step 1: build a sketch runner/scaffold - I don't want to have a separate, separately compiled sketch for each one of my small ideas, especially not during the early/warmup things. This lets me do the important utilities once, and then separate stuff out into libraries once I start making bigger, in-depth things

step 2: exercises. brainstorm/plan a list of really, really small sketches to do. nothing too original, look at others' work, build myself, make some simple ideas or tiny, simplified elements of one of the bigger projects. use this to just get into the groove of making something, often.

steps 3-infinity: research, read the papers linked below. Make notes. make experiments from these notes. hell, make blogposts. start picking at the sides of these bigger ideas, until something coalesces. (maybe also join some active generative/digital art communities, post and share, work with others? I do not like the idea of self promotion, but that is also directly in contrast to the wanting to make art that people will see and be affected by. There is only so much excitement I can have for my own projects/ideas, tho.)

### Step 1 thoughts
I can't do what I have been doing before, with p5 or python, and just have throwaway projects, or one folder per idea, and keep doing that, esp not with oF and compilation and packages and imports and and and and
so, as I mentioned above: what if I make just a runner/scaffold/base? At first I thought of it as a copyable template but, I mean. Why not just make a thing that will pull in any sketch I prepare and let me apply the same parameters/rendering to it? This might also be a MISTAKE, but I am willing to try and see. If it works, then it will  make prototyping really fast at the cost of an initial few days of development (and, if not, there will still be useful lessons from those first days). Though, first, make a very simple sketch that works, THEN build this and try and reuse/remake that sketch's loops there.

Real projects might start as sketch prototypes here, but should likely be moved to a proper, separate, compiled app. (also, at some point, take the time and take the important elements from this (argparses, rendering and render modes, color palettes, whatever else is broadly useful) and move to a utility library)

Runner structure/things it needs:
- Window management - doing the rendering is likely best done headless with video buffers, so have the ability to make this easy
- arguments, timers (frame, not clock-based), rng/seed elements, maybe ui/kb+m interaction
- scene/sketch registry, base scene/sketch class (figure out naming)
- renderer, readback, encoder, writer. All the elements for showing and recording/exporting frames.
- maybe a small (python? bash? bash.) script to automate ffmpeg (and maybe imagemagick) pipeline for exporting video/gif

An important note here - figure out, in advance, how much state a sketch/project needs. Some of these really need complex state and history, leading to long render and rerender times, if I want any specific sub-section of the pattern (and this likely messes with reproducibility. This is fine), but there might be things that do not need that complex state, which makes it very possible to just use any specific frame/time as a starting point. Also, what if I make ways to serialize state at specific points (maybe, when running interactively, I can flag interesting points via keypresses? or do automatic snapshots?) as a way to simplify getting more interesting output.

Additional thought - while interactive dev is nice to see that it works, it might be nice to also make the headless rendering repeat the animation process with different seeds (maybe in parallel) to just have more visual interest. Do I also need to think about something like a "interesting/useful seeds" db/registry?

### exercises: small elements to build as I read/reread theory
some sketch/project ideas for this early funtime
- go back to nature of code, do some of the really basic stuff from there and around (basic circle packing, dithering, truchet tiles, basic basic agents, recursive sudivision, mazes/graphs and graph traversal, all that jazz)
- value noise from scratch: 1D then 2D, integer/fractional split, hash, mix vs cubic interpolation, a bunch more. kinda going back to the noise/embroidery project from 2018/19. images as output, have as base to see if anything is useable later. (do I want to restart the noise/embroidery/fiber arts thread? have something to do while I am not screens and not work?)
- flow fields in 2d and 3d. just build, show, maybe figure out a way to store, these could be useful later. reuse some of the noise above? images.
- particle/agent + flow field. just one little guy, let it wander. image of path, video of movement, vector field visible/not. then add children and following behaviors (expand on the nature of code bit above)
- go fucking BIG on flow fields. static images and animations, 100k (or more?) particles. mess with optimization, find oF-specific traps, see how fragment shaders work.
- as a bonus to the above, repeat 100+ headless loops, varying seeds and colors, and curate results. small number of outputs, maybe fuck around with video editing and splice some together.
- try and make clouds/rocks/marble/textures from the value noise using fractal brownian motion, domain warp and ridged multifractals (maybe a small fractal digression before this?). parametrized all the way, images
- Worley/Voronoi: F1, F2−F1, cell id, make variants. still images. More book of shaders work. Maybe the big flow fields are after this?
- build on brownian stuff from above, maybe marching squares? again, go big or detailed?
- video-specific, work on seamless, parametrized loops for select sketches. 5-10s, period-locked params
- play with subframe accumulation, build motion blur/temporal aa
- repeat all vector/flow field stuff in 3d, with actual camera positioning and rotation/moviement.
- get/film a short video, pull it into oF, animate over it, reexport. do this live also. any sketch will do.


This was already a bit too much, and is where the basics kind of stop. should be time to start looking at things specific to actual future projects might be. these are more vague, but will definitely come to a point of clarity as time goes:

One of the things I've seen even in a small look at the collected literature below is that it's laplace all the way down. Maybe build a solver? Jacobi, Gauss–Seidel, Dirichlet, whaterver else there is. this will need more research and maybe a small math refresher on these. I am not sure what good/useful outputs of this look like, but should be interesting, and a big common ground/library for a lot of future work

Also also. look at flux concentration, this seems really useful in some of the lichen modelling that is based on CO2 concentrations around lichen and it's effect on growth. Maybe read up a bit on laws of diffusion?

Another big thread seems to be Jacobians. Find resources, read, make sketches.

Look at basic, basic caustics: one-wave models, sinusiod surfaces, projections.

Read up on diffusion-limited aggregation, make some models?

fuck around with some cellular automata, but don't make it basic? (these both build into some interesting lichen modelling)

look at boids for flocking, mess with separation/alignment/cohesion, make 'em move. BIG flocks, push this to see where performance starts being bleh. (1k? 10k? more?)

the most hateful bit (not really, I don't know why the hostility to knn). go back to nearest neghbors in 2d and 3d space. wheeeeee -.-. Reuse the above, topological knn, parametrized and/or adaptive radiuseses. (maybe also look at/think about density here, I am really curious about that one paper that models murmurations as density distributions instead of through nearest neighbor modelling)

Even though there's some integration on the laplace/flux concentration, I think I also need to just, seriously refresh that math base. Maybe a paper-based sidequest. And then bring it back with the approximations (euler, rk, whatever else is there, I do not remember this well, but seems necessary). find a nice way to visualize/show (probably with one of the above lines?)

core stuff to erosion things: minimal droplet w/o drainage area, then add flow accumulation, finish in per-pixel erosion filter (see <https://frozenfractal.com/blog/2025/6/6/around-the-world-23-hydraulic-erosion/> maybe, or the Lague stuff from coding train?)

work throught the inconvergent stuff (<https://inconvergent.net/>)?
 
This is kind of it for now - this is reproduced (and continues) in [the repo](https://github.com/flowerseses/of_sketchbook), followed by collected literature I would like to explore/read, both on a general level, as well as for the specific 5 things in the "statement" section above, and then actual updates and notes as I keep working on this.
