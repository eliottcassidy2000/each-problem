# The actual reciprocal lattice sum is absolutely convergent; exact prime-sector independence and a positive sine-window certificate

Transfer 2357, actual 2093/raw 2094, [Opus June20 S7](https://github.com/eliottcassidy2000/math/commit/de27ae86b4f966c82859f1af38f44a82e2cf6b60), [its reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-wide-bound-must-bandlimit-not-absolute-value-opus-0620s7.md) and [original bandlimit script](https://github.com/eliottcassidy2000/math/blob/de27ae86b4f966c82859f1af38f44a82e2cf6b60/04-computation/lrc14_widebound_bandlimited_threshold_opus_0620s7.py). The archived claim that the actual absolute Fourier majorant is infinite is false. We give a uniform elementary absolute tail, reconcile already-corrected support-six claim, and construct a rigorous positive bandlimit certificate without invoking a Selberg sandwich across alternating inclusion-exclusion products. None of this proves a thin-relation condition for all wide sets.

## 1. Absolute convergence on the ACTUAL relation lattice

Let m=k-1, all e_1,...,e_m positive nonzero integers (exclude the anchor 0), and Lambda={n∈Z^m: sum_i e_i n_i=0}. In the anchored seven-sector problem, with g_T the indicator avoiding sectors in T⊂{1,...,6}, the natural coefficient is

    K(n) = sum_T (-1)^|T| product_i hat g_T(n_i).

For fixed active support S={i:n_i!=0} of size r, all zero-coordinate factors are bounded by 1. Each nonzero factor is bounded by C/|n_i|, for example C=6/pi by a union of six arc coefficients. Thus it is enough to control the positive reciprocal sum for each active support separately. Size1 has no relation because e_i!=0.

For r>=2 take a dyadic shell vector j_1,...,j_r>=0 where 2^j<=|n|<2^(j+1), and let J=max j. Fix a coordinate with j=J. Once all OTHER r-1 coordinates are chosen, the equation of Lambda determines the last coordinate uniquely (it may not be integral or in its shell, which only decreases the count). The number of choices in this box is at most 2^(r-1) product_(other i) 2^j_i. Every reciprocal product is at most 2^(-sum j_i). Hence THAT ENTIRE box contributes at most

    2^(r-1) 2^(-J).

There are (J+1)^r−J^r exponent vectors with maximum J. The resulting absolute shell bound is summable, UNIFORMLY over all coefficient vectors of nonzero clock integers. In particular for D>=1 and J0=floor(log2(D+1)),

    sum_(relation, support S, max |n_i|>D) product_(i∈S) 1/|n_i|
        <= 2^(r-1) sum_(J>=J0) [(J+1)^r-J^r] 2^(-J)
        = O_r((1+log D)^(r-1)/D).                           (1)

The same formula starting at J0=0 bounds the entire reciprocal sum. The infinite bound is an explicitly evaluable polynomial-geometric series; no dimension-dependent unspecified estimate or sign cancellation is needed for *convergence*. The crucial distinction from the false harmonic extrapolation is that the largest coordinate has NO independent counting freedom on the relation hyperplane. Counting every coordinate independently would indeed diverge but would be counting the wrong lattice.

Multiply (1) by 2^6 C^r and sum over active supports. This gives absolute summability both of K and of the larger majorant sum_T product_i |hat g_T(n_i)| actually named in the historical brief. This includes every coset-restricted subsum. To justify the equality with the physical measure, first convolve each g_T with Fejér kernels. The resulting trigonometric polynomials are bounded by1 and converge at every non-wall point. Along the physical curve all e_i are nonzero, so the wall set is finite and dominated convergence applies. Integrate each finite product, obtaining the corresponding relation sum with Fejér factors between0 and1. Absolute summability above gives the undamped identity by dominated convergence on the lattice. It follows that ordinary symmetric box truncation is LEGITIMATE. Slow convergence and loose absolute **size** bounds are still real; absolute **divergence** is not. No claim that this coarse tail alone fits the LRC cap.

This corrects the repeated conditional-divergence claim in [HYP-2646](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2646-lrc14-coset-reciprocal-factorization.md) and S7, not the valid finite coset coefficient factorization on its declared support. Independent analytic audit verified the dyadic count, support handling and limit argument.

Independent numerical sanity (not a proof of the tail): compute the FULL zero-padded kernel by convolution of the one-coordinate truncated Fourier arrays for each T, then read frequency0. Results:

|E|D=3|D=7|D=9|D=31|D=63|exact mass|
|---|---:|---:|---:|---:|---:|---:|
|0..7|.122269|.215055|.232606|.303422|.314510|481/1470=.327211|
|0,2,...,8|.107828|.209103|.210518|.258591|.265982|1609/5880=.273639|
|0,1,3,5,7,9,11,13|.094517|.201680|.188088|.209743|.228217|6821/28665=.237956|

Nonmonotone finite boxes are compatible with absolute convergence. The archived support-six plateau omitted short relations.

## 2. The anchored two-body correction is not zero

[THM-538](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-538-lrc-seven-sector-support-6-floor.md) was already formally corrected by its author: the support-six floor holds only for the active-coordinate object Q, not for the full zero-padded coefficient K. S7 repeated the superseded floor. Here is an exact lower-support physical example rather than a floating complex value.

For k8 anchor0, condition on two positive-clock colors a,b; the number s of distinct nonzero colors among them is 0,1,2. The conditional independent completion probabilities q_s are (0,120,600)/7^5: five other independent draws must cover 6,5,4 missing nonzero colors, respectively. Thus the conditional function on a,b is

    q2+(q1−q2)([a=0]+[b=0]+[a=b])
      +(q0−3q1+2q2)[a=b=0].

Subtract uniform independent expectation. The marginals of a and b are each uniform on the physical line, so the exact anchored pair-layer change (the main effects vanish) is

    (q1−q2)(P(a=b)−1/7)+(q0−3q1+2q2)(P(a=b=0)−1/49).

For clocks 1 and2 the two probabilities are 1/7 and1/14 by literal half-sector cells, giving 2100/823543>0. Hence a true support-two anchored correction survives even for nonresonant residue pair 1,2. The source's unanchored symmetric two-body projection, which keeps only the equality term, is a different decomposition: pinning the zeroth coordinate can move higher unanchored modes into the actual two-body anchored kernel. This distinction also invalidates any certificate that tests only support>=6 relations. A frequency with ANY nonzero coordinate divisible by7 is invisible, but this is a divisibility rule, not a support-size floor.

## 3. A direct positive sine-window approximant

General p-sector anchored cover, m positive clocks. Let the Boolean cover function F on T^m read colors of its m coordinates and add anchor0. For D>=0 define the nonnegative normalized density

    J_D(t)= |sum_(j=1)^(D+1) sin(j*pi/(D+2)) exp(2*pi*i*(j-1)*t)|^2
            / sum_(j=1)^(D+1) sin^2(j*pi/(D+2)).

It has Fourier degree D and constant coefficient 1. Let Y have this symmetric density. The adjacent sine-vector recurrence with zero boundary gives

    E cos(2*pi*Y) = cos(pi/(D+2)),
    E sin^2(pi Y) = sin^2(pi/(2(D+2))).

To see the first equality directly, the cosine moment is the adjacent coefficient product sum divided by their squared sum; multiply the sine-vector recurrence by its coefficients and sum. For circular distance ||Y||∈[0,1/2], sin(pi||Y||)>=2||Y||. Cauchy-Schwarz therefore gives
    E||Y|| <= (1/2) sin(pi/(2(D+2))) <= pi/(4(D+2)).

Convolve F with the product of independent J_D densities. Couple x uniform, physical point (e_i x mod1), and its independent shifts Y_i. Each physical coordinate is uniform on the circle. Given a shift y, the mass whose sector label changes is at most p||y|| (capped at1). The cover flag can change only if at least one coordinate's color changes. Consequently, for EVERY set E of nonzero clocks,

    |p0(E) − integral (F * J_D^⊗m)(e_1 x,...,e_m x) dx|
        <= p m/2 sin(pi/(2(D+2))) <= pm*pi/[4(D+2)].          (2)

This uses a direct coupling of the cover function rather than an unjustified product of minorants and alternating signs. The smoothed function has support |n_i|<=D and the same mean M_p(k)=IID anchored coverage. If no nonzero relation in that box has all ACTIVE coordinates prime-to-p, then the finite nonconstant integral vanishes (for the p-sector F, every nonzero multiple-of-p coordinate kills its Fourier coefficient). In particular full D-dissociation is sufficient. Thus (2) bounds |p0−M_p(k)| in that regime with no Vaaler input. No support-six condition.

For p7 use pi<22/7 so the error is strictly below 11(k−1)/(2(D+2)). The archived S7 script has a separate cap transcription error at k11..13: it used 25/91,1/7,0, the complements of the later correctly indexed 66/91,78/91,1. [THM-702](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-702-explicit-finite-certificate-wide-recursion.md) gives the exact cap growth; adding 11/91,12/91,1/7 to cap10=55/91 gives the corrected table. The historical statements that the iid limit exceeds caps12,13 and hence those wide sets can be ignored do not follow; for the correctly indexed caps it is below all caps.

The exact integer threshold D for the displayed rational upper-error test (strict inequality, minimum integer D using 22/7):
|k|IID (numerator /7^(k−1))|correct cap|D|
|--:|--|--|--:|
|8|20160/823543|2243/5880|106|
|9|332640/5764801|1979/4004|99|
|10|4233600/40353607|55/91|98|
|11|46070640/282475249|66/91|96|
|12|451725120/1977326743|78/91|95|
|13|4115105280/13841287201|1|92|

For the older mistakenly used cap25/91, D491 is sufficient and minimal for this particular error test. For actual caps the new thresholds are independently verified (including exact previous-integer failure). A simple lacunary sufficient condition is E={0,1,R,...,R^(k−2)} with integer R>=D+1 (largest nonzero term dominates all smaller terms). Not every large span has this property; translated blocks and other arithmetic resonance can remain wide with low relations.

## 4. Exact physical independence theorem, all primes

For prime p and any finite tuple of nonzero positive integers e_i, the p-sector labels floor(p{e_i x}), x uniformly distributed on [0,1), are INDEPENDENT uniform colors **if and only if their p-adic valuations are pairwise distinct**.

Sufficiency, entirely physical: choose the unique least valuation a and write its clock e=p^a u with u a unit mod p. Translate x by 1/p^(a+1): this cycles the chosen label by u modulo p and fixes every higher-valuation label. The joint law is invariant under the cyclic shifts of the unique lowest label, so it is uniform independently of all others. Remove it and induct. Equivalently every nonzero Fourier relation on active coordinates has the minimum valuation unique and forces that coefficient divisible by p, which the sector coefficients annihilate.

Necessity: if two valuations tie, divide both clocks by their gcd (Haar invariance). They become coprime a,b both prime to p. Every wall of their joint two-color profile lies on the grid denominator pab. Thus every joint mass is an integer multiple of 1/(pab); independent uniform would demand 1/p², impossible since p does not divide ab. This proves even pairwise independence fails. Exact pair checks all 1<=a<b<=30 for p=2,3,5,7,11: independent counts 295,223,149,104,56 respectively of435 each, zero discrepancies (2175 tests). The proof is arbitrary prime, arbitrary clock magnitudes.

In particular the physical E={0,1,7,...,7^(k−2)} gives exactly the IID anchored cover probability at every k: the colors are successive independent base-seven digits. Such E has short relations of coefficient7, but those are exactly invisible. It is a concrete counterexample to the old complement-cap interpretation at k12,13, not a counterexample to the correctly indexed caps or to LRC. Distinct valuations, rather than huge ordinary lacunarity, are sufficient for this exact decorrelation class.

## 5. Replay

The convolution evaluator for the numerical table (complex floating arithmetic only for that table):

```js
function masks(p){return Array.from({length:1<<(p-1)},(_,m)=>Array.from({length:p-1},(_,j)=>j+1).filter(j=>m>>(j-1)&1))}
function coef(n,T,p=7){if(!n)return[1-T.length/p,0];if(n%p===0)return[0,0];let re=0,im=0;for(let a of T){let theta=2*Math.PI*n*a/p,phi=2*Math.PI*n*(a+1)/p;re+=(Math.sin(theta)-Math.sin(phi))/(2*Math.PI*n);im+=(Math.cos(theta)-Math.cos(phi))/(2*Math.PI*n)}return[re,im]}
function box(E,H,p=7){let nz=E.filter(e=>e!==0),ans=0;for(let T of masks(p)){let cc=Array.from({length:2*H+1},(_,j)=>coef(j-H,T)),X=Float64Array.of(1),Y=Float64Array.of(0),span=0;for(let e of nz){let ns=span+H*e,R=new Float64Array(2*ns+1),I=new Float64Array(2*ns+1);for(let j=0;j<X.length;j++){let a=X[j],b=Y[j];if(a===0&&b===0)continue;for(let n=-H;n<=H;n++){let [c,d]=cc[n+H],z=j+(n+H)*e;R[z]+=a*c-b*d;I[z]+=a*d+b*c}}X=R;Y=I;span=ns;}ans+=(T.length%2?-1:1)*X[span]}return ans}

for(let E of [[0,1,2,3,4,5,6,7],[0,2,3,4,5,6,7,8],[0,1,3,5,7,9,11,13]])console.log(E,[0,1,2,3,5,7,9,15,31,63].map(H=>[H,box(E,H)]));
```

For exact thresholds use integer IID numerator sum_{j=0}^6 (-1)^j binom(6,j)(7−j)^(k−1). If cap=a/b, let A=a*7^(k−1)−b*IID_num, B=b*7^(k−1); D=floor(11*(k−1)*B/(2*A))−1 for these positive gaps, as verified with exact BigInt arithmetic. The strict test is 11(k−1)B<2A(D+2).

For prime pair checks, form all walls j/(p e) for both clocks on the common grid p*lcm(a,b), evaluate the two labels on each doubled midpoint and accumulate integer lengths per pair. Check each count times p² equals the grid denominator if and only if v_p differs. Independent analytic audit verified both the theorem and the thresholds.

## Connections

[THM-2334 fixed-address absolute convergence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2334-relation-residue-current-and-character-twist-pushforward.md) uses dyadic shell counting on a different constrained gauge orbit; here the actual clock relation loses one free coordinate. [Mixed cyclotomic digit filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cyclotomic-hidden-transfer-spectral-digit-filtration.md) distinguishes level cutoffs from scalar lifetime; prime-sector independence similarly sees the actual distinct valuations. [Signed prime-clock Gram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3347-u-spine-signed-prime-clock-gram-and-projective-fold-boundary.md) keeps phase before folding; our positive kernel uses an explicit tridiagonal sine eigenvector, not absolute Gram positivity. Peer [information-optimal Witt ghosts](https://github.com/eliottcassidy2000/each-problem/commit/a740021b0fb6a999e05dbbf86a3acb7195a39aca) recover separate valuation towers but correctly disclaim general physical phase independence; the distinct-valuation criterion specifies exactly when this physical independence holds. No global LRC proof, and no assertion that the crude absolute tail alone meets the remaining cap.
