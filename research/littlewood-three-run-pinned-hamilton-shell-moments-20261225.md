# Three-run Hamilton paths on a pinned spine: constant mean, exponentially large second moment

Transfer 512/5413, index 248. Source [Kind-Pasteur March 14 S80](https://github.com/eliottcassidy2000/math/commit/b70fe974facbb0bf51a7ac12044c124eabf0642f) proposes the ascent-weighted Hamilton polynomial. [Hardy's spine-conditioned Eulerian formula](https://github.com/eliottcassidy2000/each-problem/commit/ce5cbfafd4e119f65d273e9cfbb408c9db1645fa) gives the full annealed polynomial and exact rare top coefficient (two increasing runs). We now isolate the next shell and show why its constant expectation does not justify a Poisson second-moment model.

Fix descending spine on labels 1..n; other arcs independent fair. Let Z_r count directed Hamilton words with exactly r maximal increasing runs, hence n−r ascents. Assign each numerical label its run color in {1,...,r}, order the colors in run order, and within each color concatenate labels increasingly. This is a bijection with surjective proper colorings of the numerical path satisfying
```
max(color i)>min(color i+1) for i=1,...,r−1.
```
Properness is necessary because ascending consecutive numerical labels is forbidden. Descent at a seam is required to ensure maximality. A seam is forced if these two extreme labels differ by exactly one. Each candidate path has probability 2^(1−n+f), where f is the number of such forced seams. All internal rising arrows are free and every arrow is distinct.

## Exact three-run shell
For every n≥8,
```
2^(n−1) E Z_3 = 3·2^(n−1)+4n−16,
E Z_3 = 3+(4n−16)2^(1−n).
```
At n=4,5,6,7 the scaled coefficients are 21,54,107,205.

Proof. There are 3·2^(n−1) proper three-color words, minus six omitting a color. Seam 1 fails if all color 1 sites precede every color 2 site. The prefix through the last 1 must alternate 1,3, and the suffix from first 2 must alternate 2,3. The gap between those extremes has at most one site (color 3); every choice of the last 1 with gap zero or one is unique. Thus there are 2n−3 bad surjective words at seam 1, and equally at seam 2. Both seams cannot fail for n≥4: the three ordered blocks would be monotone colors and no repeated consecutive color is allowed. Hence the unweighted good count is 3·2^(n−1)−4n.

For a forced first seam, first color 2 occurs at j, last color 1 at j+1. The j−1 earlier sites alternate 1,3 (two choices if nonempty, one if empty); the n−j−1 later sites alternate 2,3. Summation over j=1..n−1 gives 4n−8 for n≥5. Color 3 cannot be absent at n≥5. If seam 2 failed as well, the prefix before j has only color 1 (length ≤1) and the suffix after j+1 has at most one 2 and one 3, so n≤5. Thus for n≥6 all these words are valid. The same count holds for the other forced seam by reversing numerical order and color order.

Both seams forced implies first 2=j, last 1=j+1, first 3=k, last 2=k+1. Either j=k+1 (color 2 used once, at most five sites total), or j≤k−2. In the latter case before j only color 1 (at most one site), between j+1 and k only color 2 (at most one site), and after k+1 only color 3 (at most one site), so n≤7. There is no double-forced correction for n≥8. The weights 2^f therefore add twice 4n−8 to the good count. This is the exact next coefficient rather than an estimate from the Eulerian curve.

More generally, for fixed r≥3,
```
E Z_r = r ((r−1)/2)^(n−1) [1+O_r(n ((r−2)/(r−1))^(n−1))].
```
Any missing color has at most r−1 usable colors. For each invalid seam cut just after last i, the initial interval omits i+1 and the final interval omits i, so O_r(n(r−2)^(n−1)) words can fail. For forced seam choose the extreme neighboring pair, with prefix omitting i+1 and suffix omitting i, same bound. Weight is at most 2^(r−1); all remaining words have weight one. For r=2 the exact mean is 2^(2−n) for n≥5, consistent with the leading factor but arising from Hardy's rare shared bank; the error estimate above is stated only for r≥3.

## Exponentially large second moment relative to mean squared
For each fixed r≥3 there is a positive constant c_r such that
```
E[Z_r²]/(E Z_r)² ≥ c_r (1+1/(r−1)²)^(floor((n−4r−1)/3))
```
for n sufficiently large. In particular E Z_3→3 while E Z_3² grows at least exponentially with base (5/4)^(1/3). This rules out a bounded-moment Poisson approximation. It does not by itself determine Pr(Z_3>0) or weak convergence.

Proof: pin the first 2r and last 2r colors to the ordered sequence 1,...,r repeated twice. In the middle take L=n−4r−1 proper freely chosen colors following that prefix, then one guard color before the suffix different from the last free color and the first suffix color; select it deterministically, possible for r≥3. There are (r−1)^L distinct words, all giving r-run candidates. Both seams of each color transition have fixed extreme labels inside the first and last r blocks and are descending; their endpoints have different fixed colors in every candidate, so no ascending internal arrow of another candidate conflicts with them. The union of any two candidates is orientation-compatible.

Select two words independently uniformly in this restricted bank. Divide the L free sites into disjoint consecutive triples. In each triple the first and third colors agree with probability 1/(r−1) given the earlier history, because after the first color there are r−1 options for the next and exactly one return. For two independent words the joint return event has probability 1/(r−1)^2, independently across these designated triple blocks (conditional probability constant). Every such event gives a distinct shared ascending physical arrow from the first to the third site; indeed consecutive occurrences of that color, since the middle differs. If M events occur, the joint path probability is at least 2^(-2(n−1)+M). Summing over all ordered restricted candidate pairs gives (r−1)^(2L)2^(-2(n−1)) times E[2^M]=(1+1/(r−1)^2)^floor(L/3). Divide by the first-moment asymptotic, absorbing the fixed prefix/suffix costs into c_r. This is a literal shared-edge effect, not a spurious independent-word variance estimate.

## Three archive lenses
* [Anchored ternary bypass](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/chanpak_anchored_ternary_bypass_20261201/README.md): preserve the forced return endpoints when partitioning ordinary labels.
* [Blue gate spectrum](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/blue_gate_spectrum_20261117/README.md): the increasing-run chart is endpoint-sensitive; the seam cannot be approximated by a free arc.
* [Passive pubsub reader](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/chanpak_passive_pubsub_20261117/reader/PROOF.md): exact port constraints must be retained to turn counts into physical outputs. Our guard bank does so.

This is a distinct fixed-run version of the [two planted spine overlap law](https://github.com/eliottcassidy2000/each-problem/commit/1c4fb61caaa177d43a24cf8d8c284aac12fd25b3): in unrestricted relative permutations common arcs have bounded Poisson scale, but pinned three-color runs can share a positive fraction of their arcs. Searches in each-problem and the supporting abstract-structures, numerology and translations repositories did not reveal this three-run formula or exponential relative second-moment construction. No root-location result for the full Eulerian polynomial, global extremal theorem, or Chan–Pak proof.

## Exact replay
196,584 proper color words n4..16 were enumerated; the full good, single-forced incidence and double-forced counts agree with the formula for n≥8. JS function body:
```js
function words(n,r,cb){let a=[];function rec(){if(a.length===n){cb(a);return}for(let j=0;j<r;j++)if(a.at(-1)!==j){a.push(j);rec();a.pop()}}rec()}
let out=[],checks=0;for(let n=4;n<=16;n++){let bad=0,valid=0,oneF=0,twoF=0,weight=0;words(n,3,a=>{const lo=[n,n,n],hi=[-1,-1,-1];a.forEach((x,i)=>{lo[x]=Math.min(lo[x],i);hi[x]=i});if(hi.includes(-1))return;let t1=hi[0]-lo[1],t2=hi[1]-lo[2];if(t1<1||t2<1){bad++;return}valid++;let f=Number(t1===1)+Number(t2===1);oneF+=f;twoF+=Number(f===2);weight+=2**f});if(n>=8&&(valid!==3*2**(n-1)-4*n||oneF!==8*n-16||twoF!==0||weight!==3*2**(n-1)+4*n-16))throw Error(JSON.stringify({n,valid,oneF,twoF,weight}));out.push([n,valid,oneF,twoF,weight]);checks+=3*2**(n-1)}
return{checks,out}
```
