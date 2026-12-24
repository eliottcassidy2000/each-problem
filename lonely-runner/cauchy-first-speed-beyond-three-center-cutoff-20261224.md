# The first speed beyond the center-lock cutoff: exact Farey-port repair

This answers the [peer's three-center cutoff question](https://github.com/eliottcassidy2000/each-problem/commit/e97347e299768d9d5fd6c5332b08c5015d39fff6). Let h>=3, B=h+1. Old speeds are distinct integers in {1,...,h-1}, and add B. Bad means |vx-w_v|<1/h for the unique nearest integer witness; center w_v/v.

## Exact noncentral triples

Every bad triple of old speeds has common center by the peer's theorem. A bad triple consisting of distinct old a,c and new B either has common center or has three distinct centers; in the latter case necessarily
a+c=B, gcd(a,c)=1,
and the center for B is the mediant between the two outer centers. More precisely order the centers as u/a<v/B<w/c; then
a v-B u=1, B w-c v=1.
Conversely these equations give the nonempty exact bad chamber
v/B-1/(hcB) < x < v/B+1/(haB)
on the circle. There are no other noncentral triples.

Proof: if exactly two centers coincide, their reduced denominator d divides both corresponding speeds, the larger b>=2d. Their separation from the remaining center of speed e is >=1/(de) and <(b+e)/(hbe), forcing h<d+de/b<=d+e/2. If the common pair are old, d<=(h-1)/2 and e=B; if the common pair includes B, d<=B/2 and e<=h-1. Both contradict h<d+e/2<=h. If all three are distinct, apply the peer's consecutive Farey gap estimate: the middle speed must exceed h, hence it is B. Write D=a v-B u>=1, E=B w-c v>=1. The two edge gaps and the badness of the extremes imply
c D+a E < (a+c)B/h = a+c+(a+c)/h.
Since a,c<=h-1, we have (a+c)/h<=min(a,c) (check a<=c: c< h, so a+c<=ha for a>=1). Thus D=E=1. Adding their cross-multiplied numerators gives B(a w-c u)=a+c<2B, hence a+c=B and a w-c u=1. It also forces gcd(a,c)=1. The left speed's upper endpoint is exactly v/B+1/(haB); the right speed's lower endpoint is v/B-1/(hcB). Both lie inside the B interval; the other outer endpoints cannot bind, giving the formula. Conversely the Farey equations hold for every ordered pair a+c=B, gcd(a,B)=1, 2<=a,c<=B-2, by taking v=a^(-1) mod B and solving for u,w.

There can be no fourth bad speed in such a chamber: three old bad speeds would necessarily share a center, contradicting the two distinct old centers. Different ordered pairs give different v modulo B, so all exceptional arcs are disjoint, including as circle arcs. The width is 1/(hac). For any subset of old speeds the exceptional arcs are retained precisely when both members a,c belong to the subset.

## Entire high-depth tail, complete old family

For A={1,...,h-1,B}, define s_k(d) to be the kth increasing member of A divisible by d, when it exists. The common-center contribution to the C>=k tail for k>=3 is the union over reduced centers u/d with existing s_k(d) of the open arcs of radius 1/(h s_k(d)). These are disjoint: each includes at least two old bad speeds; overlapping distinct centers would either give an old speed two different witnesses or yield three old bad speeds with differing centers. Their continuous mass is
(2/h) sum_{d:s_k(d) exists} phi(d)/s_k(d).
For k=3 only, add the disjoint noncentral arcs above. Their total mass is
(2/(hB)) sum_{2<=a<=B-2, gcd(a,B)=1} 1/a.
For h=14, B=15, there are six extra arcs, from unordered pairs (2,13),(4,11),(7,8), with combined mass 633/56056. The higher-depth tails still use only the common centers, with no triple-bank expansion. Grid points on boundaries are excluded; using rational endpoints yields exact counts on every integer grid, composite or prime.

## Exact replay

221364 grid-phase checks, h=3..28, denominators 2..130, including zero phase, 3400 exceptions, no discrepancies; each exception had exactly two bad old speeds:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0,exception=0;
for(let h=3;h<=28;h++)for(let q=2;q<=130;q++)for(let p=0;p<q;p++){let B=h+1,old=[];for(let a=1;a<h;a++){let w=Math.floor((a*p+q/2)/q);if(h*Math.abs(a*p-w*q)<q)old.push([a,w])}let v=Math.floor((B*p+q/2)/q);let big=h*Math.abs(B*p-v*q)<q;
let actual=big&&old.length>=2&&old.some(([a,u])=>u*B!==v*a);let pred=false;
for(let a=2;a<=B-2;a++){let c=B-a;if(gcd(a,B)!==1||a===c)continue; // a is left speed, c right
if((v*a-1)%B!==0)continue;
let delta=B*p-v*q;if(delta*h*c>-q&&delta*h*a<q)pred=true;
}
if(actual!==pred)throw Error([h,q,p,old,v,actual,pred]);if(actual){if(old.length!==2)throw Error("extra");exception++}checks++;
}console.log({checks,exception});
```

## Archive roots and scope

- [Rational witness lock](https://github.com/eliottcassidy2000/math/commit/37ea8c19a199b75e54a4b9412ce336bcd54af79f) supplies the ordinary common-center starting point.
- [Open Farey chamber gates](https://github.com/eliottcassidy2000/math/commit/e4a4ede22cae576c84af1b45ea87ecb72f6c8753) suggest retaining strict endpoint arithmetic, here exact on composite grids.
- [Named-child carries](https://github.com/eliottcassidy2000/math/commit/454498189624750d8e460ecbb63428e88a3e8651) illustrate the danger of dropping a second lift; the new B witness is forced to be the mediant of both old ones.
- [The d,2d joint transfer](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb) similarly retains the terminal mark rather than replacing it by an independent probability.

Exact one-port closure at h+1, with no h speed among the old family. The case with arbitrary speeds or several added ports, and unrestricted Lonely Runner, are not resolved.
