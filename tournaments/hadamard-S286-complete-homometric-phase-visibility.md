# S286 extension (Hadamard pass 217): complete phase visibility via real common-toggle experiments

**Theorem.** In a cyclic Cayley tournament on an odd prime p, take ANY nonempty proper homometric cut pair A,B. Allow translations of B and a single common agreeing-site toggle, as in the inherited S286 physical experiment. Then every such count gap is zero **if and only if** the symmetric circulant interaction W is constant off the diagonal. In particular every anisotropic prime-order cyclic interaction has a nonzero actual full-central count switch from this *specific* homometric pair with some translate and one common toggle. For every odd composite modulus we classify the invisible space exactly by cyclotomic support, and give the optimal number of independent linear gap observations.

This strengthens the [S286 homometry bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session286_precise_bridges_20261112/wildcard/PROOF.md), whose prime-order nonsingularity by itself did not guarantee an agreeing-site phase breaker. It does not force a count difference of two, an absolute target or a complete physical central digit bank.

## 1. Exact reduction from translated physical toggles to two complete bipartite comparators

Retain the inherited attachment law F(C)=h+r|C|−Σ_{i<j∈C}W_ij and regular circulant W. Equal-size cuts share all non-H fusion coordinates. Homometry means autocorrelations of x=1_A and y=1_B agree; thus F(A)=F(B+t) for every translate t. Set g=Wx, g'=Wy, and k=|A|=|B| with 0<k<n. For each agreeing site v of A and B+t, letting u=v−t, the inherited single common-toggle gap is

    gap(t,v)=−(1−2x_v)(g_v−g'_u),  x_v=y_u.

As t and v vary, the allowed pairs (v,u) are EXACTLY the disjoint union of two complete bipartite graphs A×B and A^c×B^c. This is not a random sampling or possible nonphysical sign choice: each pair specifies the literal translation t=v−u and an actual reversal of the root arc in each replica.

All gaps vanish iff g is constant on A and on its complement, and g' has the same respective constants. Equivalently

    g=α·1+β x,   g'=α·1+β y.

The scalars are forced by the common row sum and the common quadratic energy xᵀWx=yᵀWy, so if one of these equalities holds, the corresponding means for the other are the same. Thus the entire invisible condition is that the two centered indicators are eigenvectors for the SAME nonconstant eigenvalue β.

## 2. Exact cyclotomic visibility and rank for every odd n

Let W be real symmetric circulant with diagonal zero, and denote its real eigenvalues on Fourier modes j∈Z/n by λ_j=λ_(−j). Define I={j≠0 : x_hat(j)≠0}. Homometry gives |x_hat|=|y_hat| so the support is shared. The centered-eigenvector condition just proved is exactly

    λ_j=β for every j∈I.

No condition on nonconstant modes outside I. Since x is a rational indicator, I is a union of entire primitive cyclotomic frequency sets, one for each d>1 dividing n at which Φ_d does NOT divide its mask polynomial a(X)=Σ_{v∈A}X^v. Write V for this set of visible d and

    R_vis= Σ_{d∈V} φ(d)/2.

The real symmetric circulant parameter space with zero diagonal has dimension (n−1)/2: one independent eigenvalue per nonzero ± pair, with λ0 fixed by trace zero. Visibility identifies all R_vis eigenvalue slots into one. Thus

    dim kernel = 1 + Σ_{d|n,d>1,d notin V} φ(d)/2,
    rank of actual translated-toggle gap bank = R_vis−1.

For rational W the same dimensions over Q hold, since the Fourier values on each order d are embeddings of an element of Q(ζ_d+ζ_d^−1), and the visible common β must be rational (explicitly from real rational inner products). No Fourier independence over a different field is assumed.

At prime p, every nonzero frequency is visible for every nonconstant Boolean mask: Φ_p=1+X+...+X^(p−1), and a degree≤p−1 polynomial divisible by it must have all coefficients equal. Therefore kernel dimension1, precisely the constant-off-diagonal W; rank=(p−3)/2. When W is anisotropic the span of actual physical gaps is not zero. This resolves the agreeing-site existence issue but leaves the smallest positive gap open.

At composite moduli the blind modes are exactly the omitted cyclotomic orders, not necessarily all composite orders. E.g. a mask periodic modulo3 on n15 observes only order3; R_vis=1, hence translated common toggles are entirely blind to every W. A periodic modulo5 mask on n15 instead has rank1. This cleanly separates prime arithmetic from actual period support.

## 3. Optimal experimental basis, and a quantitative energy identity

Select a maximal independent subset of gap linear functionals by exact elimination on their distance-weight coefficient rows. Exactly R_vis−1 independent experiments suffice to recover all visible eigenvalue contrasts, and fewer linear reads cannot do so on the full formal interaction space. At prime order, add the already known row sum 2r (from h,Q); the invisible constant is then fixed, so W is determined exactly from these (p−3)/2 actual one-toggle gap comparisons plus the row sum. The cost counts each signed *comparison of two physical count experiments* as one read; it is not an assertion that either count separately is a linear sensor or that physical Cayley interactions span the whole formal space. Composite invisible eigenvalues still require additional probes.

There is a direct square-loss connection to Fourier. Let μ_in and μ_out be the common respective means of g on A and g' on B, and g on A^c and g' on B^c. They agree because of homometry and row sums. Define errors e_v=g_v−μ_(x_v), e'_u=g'_u−μ_(y_u). Then summing over all actual translated agreeing-site gaps gives exactly

    Σ_(t,v agreeing) gap(t,v)^2
       = k[Σ_A e_v²+Σ_B e'_u²]
         +(n−k)[Σ_Ac e_v²+Σ_Bc e'_u²].

Indeed squared differences over each complete bipartite comparator cancel the mixed term after subtracting their respective means. If x0=x−(k/n)1, then e=(W−β I)x0 where β=<x0,W x0>/||x0||². Analogous formula for y0 uses same β, and homometry gives ||e||²=||e'||². Parseval with unitary DFT gives

    E=||e||² = Σ_(j≠0) |x_hat(j)|²(λ_j−β)^2,
    2 min(k,n−k) E ≤ Σ gap² ≤ 2 max(k,n−k) E.

Thus exact physical shift visibility is a weighted spectral variance of the visible eigenvalues; no hidden-sign independence approximation. The number of physical comparisons in the full bank is k²+(n−k)². One gap has magnitude at least sqrt(2 min(k,n−k) E/[k²+(n−k)²]); at an actual tournament all gaps are even integers since actual Hamiltonian counts are odd. This lower bound is a detector of anisotropy, not a guarantee of a unit switch.

## 4. Exact finite controls

313 homometric or translated-pair systems on odd orders3..27; 44,797 exact integer comparison rows. Rank computed by integer row reduction and independently predicted from exact polynomial remainder modulo cyclotomic polynomials. Includes the old non-dihedral (13,4,1) pair, whose rank is5, and periodic composite masks:
```json
[
  {
    "n": 9,
    "observed": [
      3
    ],
    "rank": 0,
    "checks": 45
  },
  {
    "n": 15,
    "observed": [
      3
    ],
    "rank": 0,
    "checks": 125
  },
  {
    "n": 15,
    "observed": [
      5
    ],
    "rank": 1,
    "checks": 153
  },
  {
    "n": 21,
    "observed": [
      7
    ],
    "rank": 2,
    "checks": 333
  },
  {
    "n": 25,
    "observed": [
      5
    ],
    "rank": 1,
    "checks": 425
  },
  {
    "n": 27,
    "observed": [
      3
    ],
    "rank": 0,
    "checks": 405
  },
  {
    "n": 27,
    "observed": [
      3,
      9
    ],
    "rank": 3,
    "checks": 585
  },
  {
    "n": 13,
    "observed": [
      13
    ],
    "rank": 5,
    "checks": 97
  }
]
```
Replay (code returns result from a function):
```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function rank(A,d){A=A.map(x=>x.map(BigInt));let j=0;for(let c=0;c<d&&j<A.length;c++){let i=j;while(i<A.length&&!A[i][c])i++;if(i===A.length)continue;[A[i],A[j]]=[A[j],A[i]];for(let h=j+1;h<A.length;h++)if(A[h][c]){let p=A[j][c],q=A[h][c];for(let l=c;l<d;l++)A[h][l]=p*A[h][l]-q*A[j][l];let g=A[h].reduce((a,b)=>gcd(a,b),0n);if(g>1n)A[h]=A[h].map(x=>x/g)}j++}return j}
function divRem(a,b){let p=a.slice(),q=Array(Math.max(0,p.length-b.length+1)).fill(0);for(let i=p.length-b.length;i>=0;i--){q[i]=p[i+b.length-1];for(let j=0;j<b.length;j++)p[i+j]-=q[i]*b[j]}return[q,p.slice(0,b.length-1)]}
let phi={};function cyclo(n){if(phi[n])return phi[n];let a=Array(n+1).fill(0);a[0]=-1;a[n]=1;for(let d=1;d<n;d++)if(n%d===0){let [q,r]=divRem(a,cyclo(d));if(r.some(x=>x))throw Error("cyclo");a=q}return phi[n]=a}
function mask(n,A){return Array.from({length:n},(_,i)=>A.includes(i)?1:0)}
function ac(A,d){return A.reduce((s,x,i)=>s+x*A[(i+d)%A.length],0)}
function test(A,B){let n=A.length,d=(n-1)/2;if(A.every(x=>!x)||A.every(x=>x))return;if(Array.from({length:n},(_,i)=>ac(A,i)!==ac(B,i)).some(Boolean))throw Error("not homometric");
 let observed=Array.from({length:n},(_,i)=>i+1).filter(x=>x>1&&n%x===0&&divRem(A,cyclo(x))[1].some(Boolean)); // poly shorter than divisor handled by remainder logic
 let expected=observed.reduce((a,x)=>a+(cyclo(x).length-1)/2,0)-1;
 let g=(A,v)=>Array.from({length:d},(_,i)=>A[(v+i+1)%n]+A[(v-i-1+n)%n]),rows=[];
 for(let v=0;v<n;v++)for(let u=0;u<n;u++)if(A[v]===B[u]){let a=g(A,v),b=g(B,u);rows.push(a.map((x,i)=>x-b[i]))}
 let actual=rank(rows,d);if(actual!==expected)throw Error(JSON.stringify({n,A,B,observed,actual,expected}));return {n,observed,rank:actual,checks:rows.length}}
let checks=0,probes=0,examples=[],seed=10;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let n of [3,5,7,9,11,13,15,21,25,27])for(let it=0;it<32;it++){let A=Array.from({length:n},()=>rand(7)<3?1:0),B=A.map((_,i)=>A[(i+it)%n]),r=test(A,B);if(r){checks++;probes+=r.checks}}
for(let [n,p] of [[9,3],[15,3],[15,5],[21,7],[25,5],[27,3],[27,9]]){let A=Array.from({length:n},(_,i)=>i%p===0?1:0),B=A.map((_,i)=>A[(i+1)%n]),r=test(A,B);checks++;probes+=r.checks;examples.push(r)}
let r=test(mask(13,[0,1,3,9]),mask(13,[1,2,5,7]));checks++;probes+=r.checks;examples.push(r);
return {checks,probes,examples}
```
The algebraic homometry and translated physical switch law are inherited; the new contribution is their exact global observability/comparison-rank/variance classification.

## 5. Three fresh roots and peer synthesis
- [opus:2026-03-17:S91](https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d): adelic Cayley and odd-cycle partitions: local allowable components determine an exact global count in Burnside, while here actual cyclotomic supports determine visibility, not merely the size of the cyclic group.
- [kps:2026-06-28:S31ao](https://github.com/eliottcassidy2000/math/commit/436833f862cd989db05764297a1d7d6a03492fe4): Fejér autocorrelation and the two separate Johnson/cyclotomic clocks: power spectrum determines support, but physical common toggles read the missing eigenvalue contrasts by comparing actual equal-label vertices.
- [klein:2026-07-10:S242](https://github.com/eliottcassidy2000/math/commit/5bbc8544f9a10965b39e18c2e3bf6db717a6fd85): strict rational interval transfer in Lean: a sufficient certificate becomes physical only at its explicit handoff; here each matrix row corresponds to exactly one literal translation and agreeing-site root-arc toggle.
Euler's recent Paley(11) symmetry factor 55 is a useful hostile: for the Paley pair-transitive interaction the whole translated phase bank has no variation at all, despite genuine symmetry and abundant cuts. The theorem exactly identifies why changing the background away from pair symmetry is needed.

The remaining absolute-tournament problem is a much stronger claim than nonzero comparison. No unit-switch family or Chan–Pak proof is asserted.
