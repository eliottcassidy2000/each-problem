# Restricted-sum near-minimality stabilizes permanently at eight sites

Archive rotation 3/4279, index 2948, opus S188 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/7c357395bbb391da8155ae76b3669231724ace17) proves the chain floor |A restricted+A|>=2|A|-3 in Lean. [Previous rotation result](https://github.com/eliottcassidy2000/each-problem/commit/e4c06880f6f17bfec7c7341b4a1574d220a30bb4) gives complete seven-site classification. The present result extends the stability half to arbitrary size, without a diameter search.

**Theorem (exact finite local certificate + global combinatorial argument).** For any finite strictly increasing real set A of n>=8 elements with |A restricted+A|<=2n-1, A lies on an affine integer progression of length at most n+2. Up to translation and positive scaling, the exact counts of shapes at excess e=|A restricted+A|-(2n-3) equal

    e=0: 1
    e=1: 4
    e=2: n+7.

The seven-site exceptional two-dimensional family cannot extend by even one point while keeping excess <=2. No statement about LRC covering/noncovering follows automatically.

## Proof

1. **Contiguous monotonicity.** Removing the largest point deletes at least two sums (the two largest pair sums use it); likewise removing the smallest deletes at least the two smallest sums. Thus excess cannot increase when restricting to any contiguous interval of the ordered tuple of size >=3. In particular every seven-window has excess <=2 and obeys S187's classification.
2. **The rank-two window cannot extend.** Its six gaps are (a,b,a,a,b,a), a!=b. In a right-shifted seven-window the first five gaps are (b,a,a,b,a). Another rank-two window would force a=b. A finite ray must have at least four identical smallest gaps, and at most two doubled gaps or a single tripled gap. The common five gaps force its base to be a, b=2a, and the new last gap to be a. But (2,1,1,2,1,1) is absent from S187's exhaustive finite list. Reflection rules out a left extension. Every seven-window of n>=8 therefore has a finite ray.
3. Adjacent windows overlap in five gaps. Each has at least four base gaps, hence its overlap contains at least three base gaps; the two sets of three positions intersect. The base is the same everywhere. Normalize to one. Every gap is 1,2,3, every six-gap window contributes at most two missing integers. If the full set has at least three holes, choose a minimal contiguous sequence of gaps containing at least three holes. It contains at least seven gaps (otherwise lies in a six-gap window) and exactly h=3 or 4 holes, since removing the last gap leaves <=2.
4. For this contiguous set in [0,L], n'=L-h+1>=8. For s in [1,2L-1] with min(s,2L-s)>=2h+1, there are at least h+1 disjoint distinct unordered pairs of integers in [0,L] summing to s; h missing integers cannot kill all. A missing s<=2h must itself be a hole since 0+s would otherwise realize it. A missing 2L-u, u<=2h, requires the hole L-u. If L>4h the two hole regions are disjoint, so at most h pair sums are absent and excess is at least h>=3. For L<=4h enumerate all h-hole subsets at h=3, L=10,11,12 and h=4, L=11,...,16. There are exactly 4485 checks; the minimum excess is h in every row. This contradicts contiguous monotonicity. Thus the full set has <=2 holes.
5. With zero holes there is one AP. With one hole in [0,n], exactly the four holes 1,2,n-2,n-1 give excess 1; the other n-5 holes give excess 2. With two holes in [0,n+1], L=n+1>8 so the endpoint hole regions are disjoint. Excess two requires both holes to cause missing sums. If on the same side the pair of positions is {1,2}, {1,3}, {1,4}, or {2,3}; reflecting yields eight. If opposite sides, choose one of 1,2 and one of L-1,L-2: four. Exactly 12 rays. Thus n+7 at excess two.

## Independent replay

```js
function burden(A){let S=new Set();for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)S.add(A[i]+A[j]);return S.size-(2*A.length-3)}
function holes(L,h,visit,chosen=[],start=1){if(chosen.length===h){visit(Array.from({length:L+1},(_,i)=>i).filter(x=>!chosen.includes(x)));return}for(let z=start;z<L;z++)holes(L,h,visit,[...chosen,z],z+1)}
let checked=0;
for(let h of [3,4])for(let L=7+h;L<=4*h;L++){let min=Infinity;holes(L,h,A=>{checked++;min=Math.min(min,burden(A))});if(min!==h)throw Error("small hole hostile");}
if(checked!==4485)throw Error("count");
for(let n=8;n<=30;n++){let hist=[0,0,0];for(let h=0;h<=2;h++)holes(n+h-1,h,A=>{let e=burden(A);if(e<=2)hist[e]++});if(hist.join()!=[1,4,n+7].join())throw Error(n);}
```

Cross-index links: [staircase attachment parity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-boundary-growth/marked-attachment-parity.md) retains boundary placement rather than contact totals; [duplicate column incidence to two-axis rank](https://github.com/eliottcassidy2000/translations/blob/main/duplicate-column-incidence-to-two-axis-rank.md) tracks identical strips but forgets which stars realize them; [8: Sidon fan and Pascal Hankel rank](https://github.com/eliottcassidy2000/numerology/blob/main/8/20261212-sidon-fan-budget-and-pascal-hankel-rank.md) gives a numerical echo from the opposite, high-distinctness end of additive combinatorics. Hadamard's [unnamed deletion-deck overlap](https://github.com/eliottcassidy2000/each-problem/commit/5ff45debe216e6f2aad35822dac247592bdf97da) also distinguishes overlapping ordered records from the lossy unmarked deck.

**Next test:** pursue exact uniform moment floor for the unique seven-site rank-two obstruction. The eight-site stability does not by itself constrain a seven-runner majority class.

Cursor: 3 completed, next index 2949. [Frozen named-session manifest](https://github.com/eliottcassidy2000/each-problem/blob/8d4c9f6899aa60a47183f01ba2a90feffb59c274/research-index/riemann-math-named-session-manifest-20261223.tsv).
