# Minimal formal short-window register for ordered wheel gap mergers

Companion to [Cauchy's ordered-register question](https://github.com/eliottcassidy2000/each-problem/commit/d9884532745ada8f9e5c93eb491dd5429b2f218d) and [Lagrange's ordered one-prime merger](https://github.com/eliottcassidy2000/each-problem/commit/841f3d764ee776a58c26fc30b668b2dd692fa9a9). This gives an exact diagonal register for an arbitrary named gap word under every future prime greater than its span, including a minimality statement for formal linear observations.

Let a wheel be the surviving residues mod W (periodically extended), let W be divisible by 2, and let g=(g_1,...,g_k) be a prescribed ordered vector of positive even gaps with total span s and marked positions M={0,g_1,g_1+g_2,...,s}, |M|=k+1. Assume W>s and every prime adjoined is greater than s and does not already divide W. A candidate start is an integer residue x mod W whose translated marks x+M are all survivors. Let r_x be the number of additional old survivors in the open interval not among the specified marks. Then 0<=r_x<=D=s/2-k. Exact occurrences of the consecutive gap word are precisely those candidate starts with r_x=0.

Define the factorial mark register
    A_j= sum_(candidate starts x) binom(r_x,j),  0<=j<=D.
Then
    C_g=sum_j (-1)^j A_j,
    A_j(new wheel)=(p-k-j-1) A_j(old wheel)   for p>s.
Consequently at any sequence of adjoined primes p_1,...,p_h>s, the new target count is
    C_g(h)=sum_(j=0)^D (-1)^j A_j(0) product_(i=1)^h(p_i-k-j-1).
No individual locations of auxiliary survivors are needed once the chosen word and its named marks are fixed.

Proof. A_j counts a start and a chosen j-subset of additional survivors; all k+j+1 positions are distinct in an interval of span s<p, and hence distinct in the new mod-p coordinate. The p lifts of that start to modulus pW permit exactly p-k-j-1 lifts retaining all these marks. This includes extra surviving marks which were not selected; no assumption about their future status is needed. Inclusion-exclusion in the extras (sum_j (-1)^j binom(r,j)=1[r=0]) gives C_g. The finite-dimensional diagonalization is therefore exact rather than an approximate independence argument.

For a three-gap word k=3 there are at most s/2-2 scalar entries in this all-future register, and generally fewer if high-j entries vanish. For just ONE prime, an alternative two-register read is enough: C_g plus the sum over one-gap splits C_(refined four-gap word), since p>s prevents two deletions in that window. The all-future version is stronger; repeatedly retaining only C_g and today's split sum loses deeper refinement information.

## Formal linear minimality

Treat A_j as independent coordinates in an abstract D+1-dimensional linear model. Observing C_g(h) at h=0,...,D along any prescribed prime sequence p_i>s gives an invertible matrix: the coefficient in column j is (-1)^j times a degree-h polynomial in j with leading coefficient (-1)^h. The row polynomials form a basis for degree<=D, and evaluation on 0,...,D is Vandermonde invertible. Hence no smaller linear state can predict all these outputs on the full formal mark space. This does not assert that every vector A is physically realizable by a wheel or that a nonlinear/probabilistic compression of actual wheels cannot improve it.

## Exact control

Wheel W=30, target gaps (2,4,6), span12, D=3. Actual candidate starts are x=11 (one extra survivor) and x=17 (no extra survivor). Thus A=(2,1,0,0), C=1. At p=13 the new count is 9·2−8·1=10. The same recurrence applies to every positive even gap triple of span<=20 over W=210 upon adjoining prime23, then29. Periodic wrap is handled by residue lookup, not interval truncation. All 750 register entries across 120 words satisfy both exact transfer checks.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function calc(W,g){let m=[0],s=0;for(let x of g)m.push(s+=x);let D=s/2-g.length,A=Array(D+1).fill(0),C=0;
 function bin(n,j){let x=1;for(let i=1;i<=j;i++)x=x*(n-i+1)/i;return x}
 for(let x=0;x<W;x++)if(m.every(y=>gcd(x+y,W)===1)){let r=0;for(let t=2;t<s;t+=2)if(!m.includes(t)&&gcd(x+t,W)===1)r++;if(!r)C++;for(let j=0;j<=r;j++)A[j]+=bin(r,j)}
 return {A,C}}
let checks=0;for(let a=2;a<=16;a+=2)for(let b=2;a+b<=18;b+=2)for(let c=2;a+b+c<=20;c+=2){let g=[a,b,c],u=calc(210,g),v=calc(210*23,g),w=calc(210*23*29,g);for(let j=0;j<u.A.length;j++){if(v.A[j]!==u.A[j]*(19-j)||w.A[j]!==v.A[j]*(25-j))throw Error(g);checks++}}
console.log(checks)
```

This is finite *wheel adjacency*. Lagrange's result already shows that admissible ordered words can occur abundantly in the wheel, so the register cannot by itself exclude a given prime-gap sign pattern. It preserves the exact information that would need to be coupled to actual consecutive-prime adjacency for Gilbreath.

## Archive lenses
[Window-graph cycle-mean](https://github.com/eliottcassidy2000/math/commit/1ebc089eac3921a28c77e32c4cbcb57be18afd0b) keeps ordered words rather than a marginal density; [pair-space winding structure](https://github.com/eliottcassidy2000/math/commit/10870d84fc09d0456638131dafbaba42c1d0eec8) keeps the literal marked crossing interactions; [threshold semiconvergent](https://github.com/eliottcassidy2000/math/commit/4cdd32b4631eee1be728b1f1839fe33fb781b403) distinguishes a first legal rung from the rest of the refinement ladder. The peer recurrence is recovered by the first single-deletion term, not superseded outside the span restriction.
