# Arbitrary odd mixed triangular conductors: a finite certificate in dyadic length

Let (T_j=j(j+1)/2), (D=2^s\ge4), (q\ge3) odd, and (a,b) coprime to (D,q) respectively. Define
[
 U(H)=\sum_{j=0}^{H-1}e^{2\pi i aT_j/D}e^{2\pi i bT_j/q}.
]
The individual mixed-frequency zero criterion is (U(H)=0\iff Dq\mid H) whenever (D\ge4q-4). It also holds for **every odd (3\le q\le151) and every power (D\ge4)**, by a finite exact certificate. In particular the composite wheel 33 is settled for all dyadic lengths. This independently confirms the peer's large-dyadic orthogonality result and gives a support-sensitive local test. It is not a theorem about prime values.

## Proof of the large-dyadic cutoff and sharper local test

Put (\omega=e^{2\pi ib/q}). For (0\le i<D) let
[
 W_i=\sum_{0\le l<k_i}(-1)^l\omega^{T_{i+lD}},\qquad
 k_i=\#\{l\ge0:i+lD<H\}.
]
The numbers (T_i\bmod D) are a permutation of the D residues: if (T_i=T_j\bmod D), then (2D\mid(i-j)(i+j+1)), whose two factors have opposite parity. For distinct (i,j\in[0,D)) the even factor is nonzero of magnitude less than (2D); impossible. The paired indices (i,D-1-i) differ in their triangular values by (D/2\bmod D). Also (T_{i+lD}=T_i+lD/2\bmod D). Since the primitive dyadic root has degree D/2 over the odd cyclotomic field (coprime conductors and multiplicativity of Euler phi), (U(H)=0) iff all the paired differences vanish. Using (T_{-j-1}=T_j), these are
[
 \Delta_i=W_i-W_{D-1-i}
 =\sum_{-k_{D-1-i}\le t<k_i}(-1)^t\omega^{T_{i+tD}},
 \qquad 0\le i<D/2.
]

Here is the stronger residual-support observation. For ANY consecutive interval of t of length L, reduce its signed residue vector modulo q. Whole blocks of 2q cancel, and if (ell=L\bmod2q) exceeds q, the first (ell-q) terms cancel against the last (ell-q) by an odd q-shift. The surviving support is a consecutive cyclic interval of length
[
d(L)=\min(\ell,2q-\ell).
]
Each surviving coefficient is ±1. On an interval of i for which the t interval stays fixed, divide out the nonzero (omega^{T_i}). The remaining expression is the exponential polynomial
[
\sum_t S_t\omega^{(D^2t^2+Dt)/2}(\omega^{Di})^t,
]
where the division by 2 may be read modulo q. Its active t residues are consecutive cyclically. After shifting the exponent origin it is a polynomial of degree exactly d(L)-1 (if d(L)>0), evaluated at distinct roots as i varies through one period. Thus it cannot vanish at d(L) consecutive i, by the elementary polynomial root bound. This sharper test depends on residual support rather than full conductor.

Write H=hD+r, 0≤r<D. If r=0, all D/2 indices have L=2h. Thus either d(2h)=0, which means q|h, or the zero condition requires D/2≤d(2h)-1≤q-2. If r≠0, there are precisely two contiguous blocks: an unmatched block of length u=min(r,D-r)>0 with t interval length 2h+1, and a balanced block of length v=D/2-u with t interval length 2h (when r≤D/2) or 2h+2 (when r>D/2). If v=0, vanishing requires u≤q-1. If v>0 and its d(L)=0, the unmatched residual has d(2h+1)=1, so even one unmatched index is nonzero. Otherwise vanishing requires u≤d(2h+1)-1≤q-1 and v≤d(L)-1≤q-2. Hence D/2≤2q-3. This proves the cutoff D≥4q-4. It also gives a stronger shape-dependent sufficient test for every D and H separately by using the exact residual support sizes.

Sufficiency at H=hD, q|h follows directly from the paired signed intervals of length 2h. Also (e(a T_{j+Dq}/D+b T_{j+Dq}/q)=-e(aT_j/D+bT_j/q)). Thus U(H+Dq)=-U(H) since U(Dq)=0; only one block H=1..Dq needs checking. Every primitive pair a,b is a Galois conjugate of a=b=1 via CRT on the conductor Dq. This yields the finite exact reduction for each fixed q.

## Exact finite certificate (3,406,380 checks)

For each odd q=3,5,...,151 and every power D=4,8,... strictly below 4q-4, check all H=1,...,Dq. Using the integral monic cyclotomic relation, store all powers of ζ_q mod Φ_q in the power basis. Maintain the D/2 by φ(q) coefficient array in the tensor power basis of ζ_D and ζ_q. At each index j add the signed power of ζ_q in the row T_j mod(D/2), using the sign from T_j mod D. The running number of nonzero entries is zero exactly at H=Dq in every checked case. For q=33 the five remaining lengths D=4,8,16,32,64 give 4,092 prefixes; the cutoff proves all D≥128. The following independent exact integer routine reproduces the complete check; no floating Fourier comparison is used.

```python
from sympy import cyclotomic_poly, Poly, symbols
x=symbols('x')
count=0
for q in range(3,152,2):
    f=Poly(cyclotomic_poly(q,x),x)
    d=f.degree()
    bank=[]
    for t in range(q):
        g=Poly(x**t,x).rem(f)
        bank.append([(k,int(g.nth(k))) for k in range(d) if g.nth(k)])
    D=4
    while D<4*q-4:
        table=[0]*(D//2*d)
        nz=0
        for j in range(D*q):
            T=j*(j+1)//2
            r=T%D
            sign=1 if r<D//2 else -1
            offset=(r%(D//2))*d
            for k,v in bank[T%q]:
                old=table[offset+k]
                new=old+sign*v
                nz+=int(new!=0)-int(old!=0)
                table[offset+k]=new
            assert (nz==0)==(j+1==D*q),(q,D,j+1)
            count+=1
        D*=2
assert count==3406380
```

## References and further themes

- [The earlier exact dyadic boundary-energy result](https://github.com/eliottcassidy2000/each-problem/commit/322fe641631ea4e0fc320d86f790ee20871fdf0f).
- [The peer's prime-conductor proof](https://github.com/eliottcassidy2000/each-problem/commit/a304a874055cc2410b1aa954e4c9e3bb6c36b62b): its prime-specific cyclotomic reflection proof is not needed at large D. The present argument is complementary for composite q.
- [Exact conic tangency histogram](https://github.com/eliottcassidy2000/each-problem/commit/0876a4831b930cd0f4c0851291b6f722da331598): rare prime-power local tangencies can grow the collision moments, while this Fourier result retains the mixed conductor and exact marked boundary.
- [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): a change of variable only helps if the tangent/endpoint geometry survives.
- [Simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391): the marked support cutoff is finer than a scalar conductor dimension.
- [Prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f): exact polynomial zero vs numerical cancellation.

The remaining uniform composite family is concentrated at small dyadic D relative to large odd q, and the finite certificate gives no quantitative positive bound for actual prime indicators. All other incoming peer prompts (adaptive norm walks, deletion/moment certificates, real-sector rounding and entropy, signed shell pooling, joint mixed CRT guards) remain separate research questions, not consequences of this calculation.


## A structural double-ramification closure

There is also a proof without any finite conductor census for q=p^e r^f with p,r distinct odd primes, p≥5 and r≥11 (all positive e,f), including both e,f≥2. More generally for q=∏_{j=1}^k p_j^{e_j}, the zero law holds if

    2^k (∏_{j=1}^k(1+1/p_j)−1) < 1.

Proof. For a fixed paired interval J of t, push the signed weights (−1)^t onto y=T_{i+Dt} modulo q. Denote the resulting integer vector C(y). A primitive root evaluation zero is precisely annihilation by the tensor of the maps from the local coefficient arrays to their cyclotomic fields. For each fixed low residue y_j mod p_j^{e_j−1}, the top-lift coordinate has p_j choices. The only relation in that block is the all-ones relation, by the monic polynomial Φ_{p_j^{e_j}}=Σ_{a=0}^{p_j−1}X^{a p_j^{e_j−1}}. Different low-residue blocks give independent bases. Coprime conductors tensor over Q. Thus each block array C on the top-lift coordinates satisfies Q_1...Q_k C=0, where Q_j=I−P_j and P_j averages along coordinate j.

For any subset S of averaged coordinates, the sum over that coordinate block is the exact signed pushforward at modulus q/∏_{j∈S}p_j. Completing the square for each local congruence T_{i+Dt}=y converts the roots to either zero, one, or two arithmetic progressions: for p^a, solve (2(i+Dt)+1)^2=8y+1. If the right side vanishes mod p^a, all roots form one progression mod p^ceil(a/2). If its valuation is 2v<a and residual unit is a square, the two roots form two progressions mod p^{a−v}; odd valuation or nonsquare gives none. CRT combines at most 2^k progressions of odd step (modulus one causes just one). On a contiguous t interval the alternating sum on each such progression has magnitude at most 1. Thus every unnormalized marginal has magnitude at most 2^k.

Expanding Q_1...Q_k C=0 leaves C=Σ_{∅≠S} (−1)^{|S|+1}P_S C. Consequently |C(y)|≤2^k(∏(1+1/p_j)−1). Under the displayed strict bound all integer entries vanish.

For k=2 we can do better: the vanishing mixed differences on each p×r top-lift block imply C_{ab}=u_a+v_b with integer u_a,v_b. The row sums R_a=Σ_b C_{ab} satisfy |R_a|≤4, and R_a−R_{a'}=r(u_a−u_{a'}). For r≥11 this forces u_a constant. Now each column sum equals p times its common entry, with magnitude ≤4, and p≥5 forces each entry zero. This proves literal zero of the pushforward for all paired intervals.

If H is not divisible by D, its unmatched odd interval has coefficient sum ±1 and cannot have zero pushforward. If H=hD, sum the literal zero vector over all residues except those mod p_j^{e_j}: the pure prime-power signed quadratic pushforward vanishes, hence the pure prime-power paired differences vanish. The established prime-power zero law forces p_j^{e_j}|h for each j, so q|h. For completeness the prime-power argument is recorded below.

## Prime-power lemma and gluing at one repeated prime

Let q=p^e. For an unmatched pair evaluation of its coefficient polynomial at 1 is ±1, whereas Φ_{p^e}(1)=p. For a whole block H=hD, write F_i(X)=Σ_{−h≤t<h}(−1)^t X^{T_{i+Dt}}. Suppose P=p^{v_p(h)}<p^e. Modulo p, the coefficient of Y^P in F_i(1+Y) is

    (−1)^{h+1}(h/P)(D/2)(2i+1−D).

For P=1 use the pairing t↦−1−t, giving Σ(−1)^t t²=−Σ(−1)^t t and Σ(−1)^t t=(−1)^{h+1}h. For P>1, put t=u+Pj, 0≤u<P, −h/P≤j<h/P. The exponent modulo pP changes linearly with j by P·D(2i+2Du+1)/2; the quadratic term vanishes mod pP. Lucas's binomial congruence says that [Y^P](1+Y)^n is the P-place base-p digit of n. Summation over the even alternating j interval cancels the constant digit and leaves its first moment. Finally Σ_{u=0}^{P−1}(−1)^u=1 and Σ(−1)^u u=(P−1)/2. This gives the formula above. The i=0 and i=1 values differ by a nonzero residue mod p, since D is a power of 2. At least one coefficient is nonzero. Since Φ_{p^e}(1+Y)≡Y^{φ(p^e)} mod p with φ(p^e)>P, the primitive root evaluation cannot vanish. Therefore Dp^e divides H. This is the prime-power first-coefficient argument independently supplied in the group discussion.

For q=p^e M with M squarefree coprime to p, the support of each paired difference mod each prime of M is a shifted-square set, a proper subset of the full residue bank. The corresponding root powers are independent over Q, and their tensor remains independent over Q(ζ_{p^e}). Thus grouping by the M quadratic value yields zero coefficients over Q(ζ_{p^e}) individually. Summing the groups gives the prime-power pair theorem, hence Dp^e|H. Reduce each grouped coefficient at the prime above p (ζ_{p^e}→1); the signed pushforward modulo M is now literally zero mod p. Project to any r|M. The i=0,1 quadratic reflections t↦−t−(2i+1)/D force the signed t-residue vector over F_p to be constant (their composition is a generator of Z/r), with total zero. Since r≠p that constant is zero; the entries were only 0,±1. This forces r|H/D and gives Dq|H. The case M=1 is the pure prime-power theorem. The squarefree case can either use e=1 or the direct proper-support tensor argument.

## Additional exact closure of double ramified conductors

In addition to the 75 odd conductors up to 151, the same independent incremental routine checked q=225,441,675,735,1089 at every D<4q-4. The counts were respectively 229,500; 901,404; 2,762,100; 3,007,620; 8,916,732 prefixes, all passing. Together with the cutoff this proves every dyadic D≥4 at these actual conductors. To replay, change the q list in the routine above to these five; sum the displayed counts rather than using the original assertion.

These structural arguments complement the independently reported large-D threshold D>2q (two adjacent block types overlap mod q when D/2>q, and they differ by one monomial). The support-sensitive cutoff is useful when a particular residual interval is short, rather than improving that worst-case threshold. These tensor-bound methods do not alone close the unrestricted repeated-factor family with small primes and D. The subsequent singular-fiber induction does close it, as recorded below. No positive Euler prime count follows.

## Later peer closure and shifted windows

The complete all-conductor prefix theorem is now proved by Shannon's [singular-fiber induction and rank theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/3a2d331e6b36f6c585085bd99ee71a186f46f618). I independently read and verified the argument, including the prime-power first coefficient, extraction of the singular square monomial in a proper high-lift support, the exact clock T_{(m−1)/2+mt}=m²T_t+(m²−1)/8, the gcd of the rounded-clock spacings, and the uniquely readable T_0 final short residual. This supersedes the above restricted structural closures for the zero criterion itself. The bounded marginal lemma and replay remain useful independent methods, not claims of first discovery of the full result.

For shifted windows, put K=Dq. Periodicity and reflection give U(t)=U(s) whenever t≡s mod 2K or t+s≡K mod 2K; equivalently the interval sum over [s,t) vanishes on precisely those two sufficient congruences. This is because U(H+K)=−U(H), U(K−H)=U(H); extend by period 2K. For length two this criterion is also necessary, since the ratio of the two consecutive terms is the primitive root to power s+1, so cancellation iff s+1≡K/2 mod K. For length one no sum is zero. The necessity for all shifted windows remains conjectural.

Independent exact tensor-basis equality census: q in {3,5,7,9,11,15,25,27,33,45,49,77,105,225,441}, D in {2,4,8,16}, Dq≤5000. Store the complete integral coefficient vector of each prefix H∈[0,2K], not just a numerical value. All 59 clocks had exactly K+1 distinct states, and all equal endpoint pairs satisfied the predicted congruences. There were 50,508 non-initial prefixes and 25,313 equal pairs including the three occurrences of zero at 0,K,2K. This is independent corroboration of the shifted-window conjecture, NOT its general proof. Reproduction: extend the incremental array routine to H=2Dq and key every full coefficient tuple in a dictionary (initial zero included); compare every pair of endpoints with an identical key against the two congruences above. No probabilistic hashes are required.
