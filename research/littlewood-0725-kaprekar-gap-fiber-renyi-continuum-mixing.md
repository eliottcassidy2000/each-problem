# Transfer 725 — Kaprekar's finite information loss and an even-width continuum mixing clock

Source [S116m13](https://github.com/eliottcassidy2000/math/commit/f0a6c1ce0a0305f827f04925242c1c53ed90497a) proposes a hierarchy of lossy computations and describes Kaprekar as irreducible except at a fixed point. A fixed point does not make an operation as a whole injective; addition and multiplication both lose their operands if only their result is retained, and a bijective map need not be constant-time computable. Here is a precise arithmetic counterpoint: exact unsorted Kaprekar word fibers, the entire fixed-width Rényi entropy limit, and an explicit short-time mixing estimate for the growing-base even-width gap process. None implies long-time finite Kaprekar convergence or Collatz convergence.

## 1. Exact weighted fibers by paired spacings

Fix base B≥2, width n≥2 with leading zeros, and let h=floor(n/2). Sort digits a₁≥...≥aₙ and define c_i=a_i−a_(n+1−i), 1≤i≤h. The earlier [Kaprekar gap sidecar](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/05-knowledge/results/chanpak_kaprekar_decimal_20261123/KAPREKAR-IMAGES.md) gives the gap image and sorted multiset count. All partitions B−1≥c₁≥...≥c_h≥0 occur. The subtraction is Σ c_i(B^(n−i)−B^(i−1)), so the c's are recovered successively from the low h powers of B: first c₁=−K mod B, subtract its exact contribution and divide by B, then repeat. Thus this gap vector is the exact output label.

To count the ORIGINAL UNSORTED digit words, write the sorted digits in ascending order b₁≤...≤bₙ and define the n+1 spacings g₀=b₁, g_i=b_(i+1)−b_i for 1≤i<n, gₙ=B−1−bₙ. Define

    z₀=B−1−c₁, z_i=c_i−c_(i+1) (1≤i<h), z_h=c_h.

Then g₀+gₙ=z₀, g_i+g_(n−i)=z_i (1≤i<h); for even n, g_h=z_h, and for odd n, g_h+g_(h+1)=z_h. The spacings contribute to the number of permutations only through which INTERNAL spacings vanish: if zero runs join equal digits into multiplicities m_j, the permutation weight is n!/∏ m_j!.

The outer pair contributes z₀+1. For each internal pair of spacings with sum z, the exact zero-mask possibilities and multiplicities are:

    z=0:       (zero,zero), weight 1
    z>0:       (zero,positive) or (positive,zero), each weight 1
               (positive,positive), weight z−1.

The unpaired even central spacing is prescribed. Sum the product of these weights and n!/∏m_j! over at most 3^(ceil(n/2)−1) masks, and multiply by z₀+1. This is an exact all-base weighted fiber algorithm, requiring no enumeration of a base-B word space. The distinction from a sorted multiset count is the factorial at the actual equal-digit runs. For width four the sum simplifies to

    F_B(x,y) =
       B                         x=y=0,
       (B−x)(12x−4)              x>0,y=0,
       6(B−x)                    x=y>0,
       24(B−x)(x−y)              x>y>0.

At decimal width four, the maximal fiber is 480 (gap pair (5,1) or (6,1)), the image has 55 values including zero, and one-step entropy is 5.394341331 bits for uniform digit words, not log₂55. The fiber count therefore reads genuinely different information from the image stock.

## 2. The all-width entropy formula at growing base

Fix n while B→∞, put h=floor(n/2), r=ceil(n/2). For continuous independent uniform digits on [0,1], the n+1 order-statistic spacings have constant density n! on their simplex. Aggregating the pairs as above gives a Dirichlet vector on the h-dimensional simplex with r parameters 2 and h+1−r parameters 1. The density in gap coordinates is

    f(z)=n!∏_(r paired coordinates) z_i,

with Σ z=1. The coordinate transform from ordered gaps has determinant magnitude one in independent coordinates. Its maximum is n!/r^r (possibly at a boundary in the even case).

The exact zero-mask formula proves the discrete-to-continuous limit: interior scaled cell probabilities B^h p_K converge locally uniformly to f, since both-positive internal masks supply the leading degree and all repeated-digit alternatives cost a power of B. The finite scaled densities are uniformly bounded by the multinomial-factor bound and the unweighted sorted fiber product. Boundary cells occupy an O(1/B) fraction of the lattice; the even central zero face can have a different weight, but this is negligible for any fixed finite positive Rényi order. Thus bounded convergence justifies the entropy integrals. The supremum converges too: the sorted count upper bound has maximum asymptotic n!/r^r, and interior approximations to the maximizer give a matching lower bound.

Let H_α be Rényi entropy in bits of the image under uniform words. For 0≤α<∞, α≠1,

    H_α(K)=h log₂B
      + (1/(1−α)) log₂ [ (n!)^α Γ(α+1)^r / Γ(rα+h+1) ] + o(1).

This follows by integrating f^α on the simplex; standard beta integrals or repeated one-dimensional beta integration suffice. At α=0 it agrees with the known image count binom(B+h−1,h)~B^h/h!. The Shannon and min-entropy constants are

    H(K)=h log₂B + [r(H_n−1)−ln(n!)]/ln2 +o(1),
    H_∞(K)=h log₂B−log₂(n!/r^r)+o(1),

where H_n in the bracket is the nth harmonic number. In particular the conditional information discarded by this deterministic map is the original n log₂B bits minus H(K). For n=4 the constant in H(K) is (13/6−ln24)/ln2=−1.45912324546... bits. This is a smooth spectrum at every positive fixed Rényi order; there is no general threshold forced by irreversibility.

## 3. Even-width continuum shortcut and an honest finite-base time window

Now fix n=2h, and work with normalized descending gap vectors c/B. Whenever all h gaps are positive, the subtraction digits are, up to an error at most 1/B in each coordinate, the multiset

    c₁/B,...,c_h/B,1−c_h/B,...,1−c₁/B.

This follows directly from the borrow formula (only boundary ±1 corrections). Pair the descending and ascending sorted output digits. In the continuum, the next gap vector is exactly the decreasing rearrangement of

    |2x₁−1|,...,|2x_h−1|.

Call this sorted tent map T. It is a quotient of independent one-dimensional tent maps, since sorting commutes with applying the same scalar function to all coordinates. It has the uniform probability measure on the ordered simplex as an invariant distribution. More precisely, unsort the initial Dirichlet gap density symmetrically onto the cube; this density is Lipschitz for fixed h (a polynomial on each order chamber, sorting is Lipschitz). For the product tent map at depth t there are 2^t inverse branches in each coordinate, one per interval of length 2^(−t), with equal Jacobian magnitude. The transfer operator averages the density at one point per product cell. Comparing this Riemann sum with its integral gives sup-norm O_h(2^(−t)) distance from constant 1. Sorting back proves the ordered gap distribution is within O_h(2^(−t)) total variation of uniform on the simplex. This is explicit continuum mixing, not a numerical assumption.

For the FINITE base calculation, couple the initial B-ary word to uniform continuous digits via floor(BX_i). Gap vectors initially differ by ≤1/B in sup norm. Sorting is nonexpansive in sup norm and T is 2-Lipschitz. Until a true discrete gap becomes zero, the one-step discrepancy is ≤2/B, so after t steps it is at most 3·2^t/B. A zero discrete gap before time t forces the corresponding continuum smallest gap to be O(2^j/B) at some j<t. The unsorted continuum density is uniformly bounded at all times (transfer averaging does not increase its sup norm). Therefore the union of these bad endpoint events has probability O_h(2^t/B). No approximation is made to the discrete rule once a gap vanishes: the borrow formula has a real change of branch there.

Consequently for a uniform initial finite word, the law of its normalized gap vector after t Kaprekar applications has Wasserstein-1 distance (or bounded-Lipschitz distance) from uniform on the ordered simplex bounded by

    O_h(2^(−t) + 2^t/B).

Indeed on the good coupling event the two gap vectors have the above distance, the complement is bounded by simplex diameter times its probability, and the independent continuum transfer gives the first term. At t=floor((log₂B)/2) this is O_h(B^(−1/2)). More generally any t→∞ with 2^t=o(B) gives weak convergence to the uniform ordered-simplex law. It is a genuinely finite-base quantitative time window even though the finite process may have periodic attractors later. A discrete distribution cannot approach continuous uniformity in total variation, and macroscopic mixing does not assert growth of discrete entropy under deterministic iteration.

## 4. Exhaustive checks

Independent enumeration of 603,560 actual words across 49 (B,n) cases, n=2..8 and B=2..10 with B^n≤250000, compared all 879 nonempty gap-fiber cardinalities to the paired zero-mask formula. Width-four direct entropy through B=1000 gave:

    B        H(K)−2log₂B     max fiber
    10       −1.2495148588     480
    100      −1.4387049034     58800
    1000     −1.4571157320     5988000

For widths four and bases 10,50,100,200, start at every positive gap pair, compare literal digit subtraction and sorted tent iterates in the integer-scaled coordinate until discrete central gap zero or floor(log₂ B) steps. All 167,338 valid comparison steps satisfy the deterministic error bound 2(2^t−1) from coincident initial coordinates; 1,828 runs hit the designated zero stopping guard. The analytic probability estimate is separate from this finite uniform-pair replay.

Exact unsorted-fiber checker:
```js
function fact(n){let v=1;for(let i=2;i<=n;i++)v*=i;return v}
function fiber(B,n,c){
 let h=Math.floor(n/2),z=B-1-c[0],sum=0,gaps=Array(n+1).fill(0);
 function visit(i,w){
  if(i>h||i===h&&n%2===0){
   if(n%2===0)gaps[h]=c[h-1]===0?0:1;
   let run=1,den=1;
   for(let j=1;j<n;j++){if(gaps[j]===0)run++;else{den*=fact(run);run=1}}
   den*=fact(run);sum+=w*fact(n)/den;return
  }
  let a=i<h?c[i-1]-c[i]:c[h-1];
  if(a===0){gaps[i]=gaps[n-i]=0;visit(i+1,w)}
  else{
   gaps[i]=0;gaps[n-i]=1;visit(i+1,w);
   gaps[i]=1;gaps[n-i]=0;visit(i+1,w);
   if(a>1){gaps[i]=gaps[n-i]=1;visit(i+1,w*(a-1))}
  }
 }visit(1,1);return(z+1)*sum;
}
for(let n=2;n<=8;n++)for(let B=2;B<=10;B++){
 if(B**n>250000)continue;
 let h=Math.floor(n/2),m=new Map;
 for(let N=0;N<B**n;N++){
  let z=N,d=[];for(let j=0;j<n;j++){d.push(z%B);z=Math.floor(z/B)}
  d.sort((a,b)=>b-a);
  let c=d.slice(0,h).map((v,i)=>v-d[n-1-i]),key=c.join(",");
  m.set(key,(m.get(key)||0)+1)
 }
 for(let [key,v]of m)if(fiber(B,n,key.split(",").map(Number))!==v)throw Error("fiber")
}
```

## 5. Archive and peer parallels

- [Kaprekar gap sidecar and physical image](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/05-knowledge/results/chanpak_kaprekar_decimal_20261123/KAPREKAR-IMAGES.md) gives the sorted multiset register and image size. The new results count the unsorted fibers without enumerating all original words, then derive entropy and finite-base coupling.
- [Kaprekar tetrahedron geometry](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/04-computation/kaprekar_geometry_s116n.py) retains actual four-digit structure; paired ordered spacings rather than numerology explain its two-dimensional continuum law.
- [The four-letter golden crown](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/research/cauchy-crypto086-quaternary-golden-degree-four-crown.md) keeps physical digit omissions. Here equal-digit runs, not merely gaps, control the exact unsorted factorial weight.
- The peer's [joint Rényi precision crossover](https://github.com/eliottcassidy2000/math/commit/8d68667e00ee81d2897442dd692e81fe409846ac) has rare small-prefix rows and a high-order threshold. Kaprekar's smooth bounded normalized density gives a contrasting model with no finite positive-order threshold. The peer's [robust finite-factor obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798275173710299) is a different dynamical theorem: our tent-map reduction works only with an explicit growing-base error guard, not as an exact factor of Collatz.

Open: late discrete Kaprekar behavior beyond the logarithmic coupling window, especially central-zero branches and fixed-base cycles. Nothing here asserts that entropy or a continuous mixing law proves convergence of the integer iteration.
