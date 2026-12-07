#!/bin/sh
# Three random starting points for a new look, so separate runs do not all land on the model's favourite.
# usage: look.sh [seed]
awk -v seed="${1:-$(od -An -N2 -tu2 /dev/urandom | tr -d ' ')}" '
function shuffle(a,n,  i,j,t){for(i=n;i>1;i--){j=1+int(rand()*i);t=a[i];a[i]=a[j];a[j]=t}}
BEGIN{srand(seed)
 ng=split("pure white|near-black (dark)|one bold colour as the page background|cool pale grey|soft tint of the accent hue|black and white, high contrast",g,"|")
 nh=split("red|orange|yellow|lime|teal|cyan|blue|indigo|violet|magenta|pink|no accent hue: ink only",h,"|")
 nt=split("geometric sans (Avenir Next, Century Gothic)|grotesque, very heavy (Helvetica Neue, Arial)|condensed uppercase display (Avenir Next Condensed, Roboto Condensed)|rounded sans (ui-rounded, SF Pro Rounded)|monospace headings (ui-monospace, Menlo)|humanist sans (Optima, Candara)|high-contrast serif (Didot, Bodoni MT)|slab serif (Rockwell, Roboto Slab)",t,"|")
 nl=split("big type, no hero image|dense list or table first|split screen|large colour blocks|single narrow column|asymmetric grid|poster: one oversized element|sidebar and content",l,"|")
 shuffle(g,ng);shuffle(h,nh);shuffle(t,nt);shuffle(l,nl)
 for(i=1;i<=3;i++)printf "%d. ground: %s · accent: %s · type: %s · layout: %s\n",i,g[i],h[i],t[i],l[i]}'
