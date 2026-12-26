# Exact doubling cannot cover a complete safe gap with six faster combs

This answers the exact-resonance question in the [centered gap census](https://github.com/eliottcassidy2000/each-problem/commit/05a554905160023ce11f28c3d9409daa7a57405d), using the signed endpoint ordering from the [affine-comb crossing calculation](https://github.com/eliottcassidy2000/each-problem/commit/3d926cf25f4d6d28d96bf38db8057ea00b0495c2). Radius is 1/14 throughout. Normalize a complete safe gap of speed c by z=c(t-(k+1/2)/c) in [-3/7,3/7]. Faster ratios are v/c; each is allowed its actual phase, and the bound below even allows independent arbitrary phases.

## Exact two-wing capacity

Let W=[-3/7,-1/28] ∪ [1/28,3/7]. For every ratio r>=19/10 and phase phi,
```
|{z in W : ||r z + phi|| < 1/14}| <= 12/77,
```
with equality attainable at r=11/3. Here |W|=11/14. A periodic indicator of a circle interval of length p=1/7 has centered primitive with oscillation p(1-p)=6/49. For r>=6 its integral over each component differs from r times the expected fraction by at most 6/49 in slope-scaled coordinates. Dividing lengths back by r gives total <=11/98+12/(49r)<=15/98<12/77.

On 19/10<=r<=6, work in the coordinate u=r z. For fixed r the covered length is periodic piecewise affine in phi, so a maximum occurs at an alignment of a wing endpoint with a comb endpoint. Write the four wing endpoints as z=j/28, j in J={-12,-1,1,12}. The eight phase branches are phi=eps/14-r j/28, eps=±1. On an anchored phase branch, before dividing by r the overlap is affine in r between crossings, and possible crossings occur only at r=(28m+e)/(i-j), i!=j, i,j in J, e in {-4,0,4}. Within each resulting interval the ratio of an affine function to r is monotone or constant. The following entire finite check uses integer endpoints and cross multiplication. It has 25 slopes, 200 tests, and verifies the equality example; no optimization tolerances enter.

```js
const J=[-12,-1,1,12],g=(a,b)=>b?g(b,a%b):Math.abs(a);
let B=new Map;
function add(p,q){if(q<0){p=-p;q=-q}
 if(10*p<19*q||p>6*q)return;
 const d=g(p,q);p/=d;q/=d;B.set(p+"/"+q,[p,q]);}
add(19,10);add(6,1);
for(const i of J)for(const j of J)if(i!==j)
 for(let m=-7;m<=7;m++)for(const e of [-4,0,4])add(28*m+e,i-j);
let hits=0,checks=0;
for(const [p,q] of B.values())for(const j of J)for(const e of [-1,1]){
 const ph=2*e*q-p*j;let S=0;
 for(const [a,b] of [[-12,-1],[1,12]])for(let m=-8;m<=8;m++){
   const c=28*q*m-ph;
   S+=Math.max(0,Math.min(p*b,c+2*q)-Math.max(p*a,c-2*q));
 }
 const D=28*p;
 if(77*S>12*D)throw Error("bound");
 if(77*S===12*D){if(3*p!==11*q)throw Error("equality slope");hits++}
 checks++;
}
if(B.size!==25||checks!==200||hits!==2)throw Error("witness");
```

Indeed the tested scaled intervals are [-12p,-p] and [p,12p], with comb center 28qm-ph and half-width 2q, then division by 28p restores original z length. The chosen m bounds cover all endpoint crossings and all arcs that can meet either wing because r<=6 and |J| has maximum 12.

## Exact doubling and an open band around it

At least larger ratio s=d/c=2 the normalized d phase at gap center is zero modulo one. Its only danger interval in the gap is (-1/28,1/28), so the five remaining combs must cover W. Their total possible measure on W is at most 60/77=120/154, whereas |W|=121/154. Thus at least 1/154 of normalized time remains uncovered, i.e. at least 1/(154c) in the original complete gap. No overlap was counted as two independent penalties.

For a putative actual six-cover with s>=19/10, let u=||s(k+1/2)||. The [centered survivor phase restriction](https://github.com/eliottcassidy2000/math/blob/71659e81b67490b7080999d2c7624c10153dc87f/01-canon/theorems/THM-1267-centered-survivor-protrusion-law.md) gives u<(563-270s)/630. In particular u+3s/7<563/630<13/14, so the least larger comb has at most its centered danger component in the gap. Its center relative to zero has absolute value u/s and its half-width is 1/(14s). Its intersection with W has length at most
```
max(0,Delta+u/s)+max(0,Delta-u/s),
Delta=1/(14s)-1/28.
```
Coverage requires this to be at least 1/154 after the other five combs have paid at most 60/77. Since 2 Delta<=1/266<1/154 when s>=19/10, it is necessary that Delta+u/s>=1/154. Thus every such cover requires
```
s/154+(s-2)/28 <= u < (563-270s)/630,
s < 13376/6525 < 2.05.
```
For s in the remaining range below 19/10 the last upper bound is automatic; no lower phase fence is asserted there. This closes exact doubling and sharpens the ratio cap, not the full six-comb covering problem.
