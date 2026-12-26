# The near-maximal Schur deficit is exactly a Ferrers diagram

Transfer 500, final index 4211 Death-star S58g [source](https://github.com/eliottcassidy2000/math/commit/392100d92354dc3c558d4a96db00e2e5a565cf7a). S58g checks a few non-AP 12-cores and hypothesizes a link between Schur deficit and lonely-runner margin; the global deficit-to-margin implication is not proved. Here we prove the missing structural classification for *small Schur deficit*, with an exact number of normalized core shapes. For context, the r-value definition and its zero-deficit AP extremum are classical: [Sophie Huczynska, Beyond Sum-Free Sets in the Natural Numbers, Theorem 3.1](https://arxiv.org/abs/1106.3421), published in EJC 21(1) (2014). This note gives a self-contained restricted-range refinement; it does not claim a priority result across the literature.

## Theorem

Let C={c_1<...<c_n} be positive integers, and let T(C)=#{(a,b) in C²:a+b in C}. Define the deficit

    D = n(n-1)/2 - T(C).

Equivalently D counts pairs (i,j) with i>j and c_i-c_j not in C. If 0<=D<=n/4 then, after dividing by the gcd, C has exactly the form

    c_i=i+lambda_i,
    0<=lambda_1<=...<=lambda_n,
    sum_i lambda_i=D.

Conversely every partition lambda of D padded to n positions and arranged in nondecreasing order gives such a normalized set. Hence the number of shapes at exactly deficit D is the ordinary partition number p(D), not a bounded-height computational observation. In particular all such sets contain [1,n-D] and lie in [1,n+D] after normalization.

The case D=0 is the known AP equality (Huczynska Thm.3.1). We prove D>0 as follows.

## Proof: zero-row rigidity

Let d=c_1 and define e_i=#{j<i:c_i-c_j not in C}; the sum of these nonnegative row deficits is D. A zero row means the earlier prefix C_(i-1) is invariant under reflection x->c_i-x: each difference is positive and smaller than c_i, the map is injective, and the finite domain and codomain have the same size.

If e_i=e_(i+1)=0, compose the two reflections on C_(i-1). With g=c_(i+1)-c_i we get x+g in C_i for each x in C_(i-1), and g itself is in C_i by the zero row i+1. Consequently

    C_i={g} disjoint union (g+C_(i-1)).

The sorted order forces c_1=g and c_j=c_(j-1)+g for j<=i; also c_(i+1)=c_i+g. Thus the entire prefix of length i+1 is d,2d,...,(i+1)d.

There are at most D nonzero rows. Since n>=4D, some successive zero rows exist. Take the last such pair, giving an initial AP prefix of length L. After it, the suffix starts with a positive row deficit and never has two consecutive zeros. Hence n-L<=2D, so L>=n-2D>=2D and n-L<=L.

## All elements are multiples of d

Suppose u>0 suffix elements are not divisible by d. For each such element z, its L differences z-jd (1<=j<=L) are positive, distinct and nonmultiples of d. At most u-1 of these can be present in C, since the differences are smaller than z. These distinct rows contribute at least u(L-u+1) missing pairs. But 1<=u<=n-L<=L implies u(L-u+1)>=L>=2D>D. Contradiction. Thus every element is divisible by d, and d is the gcd. Divide by d.

## Every suffix row has a defect

The prefix is now [1,L]. The first missing integer L+1 really is missing: otherwise the first post-prefix row is L+1 and zero, contradicting the choice of the last consecutive zero pair. A hypothetical zero suffix row at c implies [c-L,c-1] is contained in C by reflection. If c<=2L+1 this interval contains the missing L+1. If c>=2L+2 it consists of L earlier suffix elements, impossible because the entire suffix has at most L elements and the row itself is not earlier. Therefore every suffix row contributes at least one defect; t=n-L<=D.

For a suffix element x, its L differences against the prefix include at most max(0,2L-x+1) elements in the prefix, and at most t-1 in the suffix. As the total deficit is D, this gives

    min(L,x-L-1) - (t-1) <= D.

Since L-(t-1)>D (L>=n-D>=3D and t<=D), it follows x<=L+D+t=n+D.

## Ferrers cells are literal missing differences

Now put lambda_i=c_i-i. It is nonnegative and nondecreasing, initially zero. For each row x=c_i, a missing difference x-y must be a missing positive integer h>L and h<x. Conversely every such hole h gives y=x-h, which lies between1 and (n+D)-L-1<=2D-1<=L, so is in the initial prefix. These are mutually inverse maps; the row deficit equals exactly the number of holes below x, namely x-i=lambda_i. Summing gives sum lambda_i=D.

Conversely start from any padded nondecreasing partition of D. Its first n-D entries are zero and the last at most D. The set x_i=i+lambda_i is strictly increasing, contains [1,n-D], and has max<=n+D. The same hole-to-difference map works because 2D-1<=n-D. Hence its exact deficit is D. This proves the bijection.

Notice the Ferrers **columns are hole labels**, not the physical summand labels x-h; in the latter coordinates successive rows are shifted. This is a lossless marked description, not the assertion that every missing-pair adjacency graph is literally nested.

## n=12 corollary and exact arithmetic echoes

Here T_max=66, and all primitive shapes at D<=3 are:

- D=0: [1,12].
- D=1: [1,11] plus 13.
- D=2: [1,11] plus14; [1,10] plus12,13.
- D=3: [1,11] plus15; [1,10] plus12,14; [1,9] plus11,12,13.

Thus all these shapes have Hamming replacement distance at most3 from [1,12] after normalization. To obtain a lonely-runner margin one still needs to apply a correctly scoped witness theorem to the far speed; the deficit-to-margin implication for general fragmented cores is not established here. In particular do not infer that all positive deficits are in this range.

A useful exact identity of the Ferrers stratum is

    T(C)+sum(C/gcd(C))=n².

At n=12, T=66−D and normalized sum=78+D, hence exactly144 at every allowed shape. At D=2 this is 64+80, and at D=3 it is 63+81=144 (63 is 2^6−1, 81 is 3^4). These are arithmetic consequences of cell-by-cell accounting, not claims about music, attention, Fermat primes or unrestricted LRC. The number of shapes for D=0,1,2,3,4 at n>=16 is 1,1,2,3,5, the partition—not a Fibonacci extrapolation—sequence.

## Exact replay

Exhaust all increasing positive sets of size n in [1,n+6] for n=4..16 and retain primitive sets whose deficit<=floor(n/4). 245,037 candidate sets; exactly64 qualifying primitive sets across those n. Every one has the predicted Ferrers form and counts p(D). The proof applies to unbounded integer sets and arbitrary scaling.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function deficit(V){let S=new Set(V),d=0;
 for(let i=0;i<V.length;i++)for(let j=0;j<i;j++)if(!S.has(V[i]-V[j]))d++;return d}
let total=0,good=0,rows=[];const p=[1,1,2,3,5,7,11,15,22];
for(let n=4;n<=16;n++){let lim=n+6,ds=Array(Math.floor(n/4)+1).fill(0);
 function rec(s,x){if(s.length===n){total++;if(s.reduce(gcd)!==1)return;
 let d=deficit(s);if(d>=ds.length)return;good++;ds[d]++;
 if(s.slice(0,n-d).some((v,i)=>v!==i+1)||s[n-1]>n+d||s.reduce((z,v,i)=>z+v-i-1,0)!==d)
 throw Error(JSON.stringify({s,d}));return;}
 for(let k=x;k<=lim-(n-s.length)+1;k++)rec(s.concat(k),k+1)}
 rec([],1);if(ds.some((x,i)=>x!==p[i]))throw Error(JSON.stringify({n,ds}));rows.push([n,ds]);}
if(total!==245037||good!==64)throw Error("census");console.log({total,good,rows})
```

Connections: the archive [S58d gap-excess](https://github.com/eliottcassidy2000/math/commit/3857e0fc4e1c2433b3d66c3b41609b71a1b9) pins residue spans under an extra gap hypothesis; here the row defects force a genuine unscaled integer prefix without any maximum-time hypothesis. [S58e](https://github.com/eliottcassidy2000/math/commit/1c9ddc42239a7b4632218573a7d06e892b9db482) shows why that does not automatically decide phase maximality. [Prime-slot deep-well extensions](https://github.com/eliottcassidy2000/each-problem/commit/9d7499fea79f9b2f3b63b29a278ca6f21efc636b) settle one particular zero-deficit founder family. The peer's [named matching-component test](https://github.com/eliottcassidy2000/each-problem/commit/94b57af1c50712f84da7b639a6aed7eeea32e80c) likewise uses named pair incidences rather than the count alone, in a different problem. Next: improve n/4 cutoff or exploit the marked Ferrers cells in an actual foreign-denominator covering witness. LRC and Erdős #151 remain open.
