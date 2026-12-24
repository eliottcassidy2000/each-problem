# Effective, core-uniform modular capacity for fixed-port tails in every base

Littlewood chronological pass 120, actual index 5269, KPS 2026-11-09 S19. Read [fixed-port proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s19_fixed_port_tails_20261109/PROOF.md), [Session206 weighted capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md), and checked later [THM-5134](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5134-f1-local-densities-at-every-odd-modulus-prime-power-factor-and-the-four-square-singular-series.md) for provenance. Session206 already establishes parity-specific logarithmic capacity and fixed-source o(X) residue asymptotics in base2; later THM-5134 gives power savings for the specialized F1 family. The extension here gives an explicit, computable exponent for arbitrary physical fixed-port cores in every base, uniform in normalized core width whenever R-d is a fixed fraction of R. It counts inputs with multiplicity, not distinct attained targets.

## Statement
Use S19's notation h0,R,Delta,d=h_u, with R>d>0. Let integer base x>=2, alpha0=(h0-1)/x and
    alpha(n)=alpha0+[R n+Delta (n mod2)-d Q(n)]/2,
where n encodes bridge positions and Q is S19's binary pair sum. Thus H_x=1+x alpha for actual physical tails. For fixed epsilon>0 restrict to cores with d/R<=1-epsilon; all physical Delta satisfy |Delta|<=R. Write z=d/R, Y=2(X-alpha0)/R, and assume Y>=0. For any fixed odd modulus p>=3 let g=gcd(R,d,p), and let A_(b,a)(X) count all n>=0 with alpha(n)<=X,n=b mod2,alpha(n)=a modp. Outside the exact coset
    a=alpha0+2^{-1}Delta b mod g
the count vanishes. Here 2 is invertible modulo odd g.

On the coset,
    A_(b,a)(X)=(g/p)*Y integral_(b/2)^((b+1)/2) du/(1-z u)
                      + O_(epsilon,p)((Y+1)^(1/(1+delta_p))),
where delta_p>0 is any explicit binary digit-chain contraction exponent certified below, chosen <1. The constant is independent of the core and base after normalization, with the stated epsilon constraint. In particular if p divides x, then d=1 modp (for prime p), so g=1 and all normalized alpha residues have the same leading capacity. For x=3 the actual heights in classes 1,4,7 modulo9 therefore have equal asymptotic representation mass, not necessarily equal distinct-output density. Sum over the two b classes for total capacity. R=d is the sink boundary: initial B repeats do not change its state; first S replaces R by 2d and Delta by0, removing the redundant infinite prefix, then this theorem applies to the canonical non-sink core. The isolated original core is separate.

## Quantitative digit mixing
Session206 proves the primitive finite Markov chain on (a,q) in Z/(2p) x Z/p:
    (a,q)->(2a+t mod2p,q+t(a+(a mod2)) modp), t=0,1.
It tracks (n,Q(n)) under binary append and has uniform stationary law; strong connectivity and aperiodicity are proved there for every fixed odd modulus including composites. Write D=2p². Let C_L(i,j) be the number of L-bit words taking state i to state j, and m_L=min C_L. Whenever m_L>0, set eta=D*m_L/2^L. The L-step stochastic matrix is eta times the uniform reset plus (1-eta) times a stochastic matrix fixing uniform measure. Thus after j free bits, total variation from uniform is O_p(2^(-delta_p*j)) for any 0<delta_p<1 with 2^(-L delta_p)>=1-eta. Such an L exists: via the state (0,0), which has a self-loop, two shortest directed paths of lengths <=D-1 can be padded to length 2D-2. Hence m_(2D-2)>=1. This supplies an explicit positive exponent for every odd p, with stronger short exact counts below.

An arbitrary integer interval [0,J) is a disjoint union of at most one aligned dyadic interval of each length 2^j. In each, high bits are fixed and j lower bits independently range over every word, even when the prefix is zero. Therefore the count in any desired stationary-measure event differs from the uniform prediction by
    O_p(sum_(2^j<=J) 2^((1-delta_p)*j))=O_p((J+1)^(1-delta_p)).
This step avoids a separate need for leading-bit truncation or discarding a low interval.

## Pass through the actual height cutoff
Let u(n)=sum bit_i(n)2^(-i-1), binary radical inverse. Expanding n*u(n) gives the i>j pair contributions 2^(i-j-1), plus diagonal and i<j terms O(log(2+n)); the adjacent correction in Q is likewise O(log(2+n)). Hence Q(n)=n*u(n)+O(log(2+n)) absolutely. Divide the height inequality by R/2 to write n(1-z u(n)) +O(log(2+n)) <=Y uniformly over the cores. Because 1-z>=epsilon, admissible n<=C_epsilon(Y+1).

Choose K=2^ell, and condition on n=K j+r with 0<=r<K, parity b=r mod2. Write u_ell(r) for the first ell radical-inverse bits; the remaining error is at most 1/K. In this residue, replacing the actual cutoff by
    j <= [Y/(1-z u_ell(r))-r]/K
changes at most O_epsilon((Y/K+log(2+Y))/K +1) choices of j. Summing over r gives O_epsilon(Y/K+K+log(2+Y)). When a truncated cutoff is negative the corresponding interval is empty, with the same bound.

Within any one such initial j-interval, the digit mixing estimate applies before appending the fixed ell-bit suffix r. Under the uniform initial state, the suffix still gives independent uniform n modp,Q(n) modp (affine bijection on first residue, translation on second), with parity fixed. Consequently alpha residues are uniform on the stated coset by the gcd homomorphism; direct arithmetic gives exact exclusion elsewhere. The sum of errors over all K low residues is
    O_(epsilon,p)((Y+1)^(1-delta_p) K^delta_p + K +Y/K+log(2+Y)).
The remaining sum of main terms is a Riemann sum in the radical-inverse half interval [b/2,(b+1)/2], since bit reversal permutes the low residues there. Lipschitz constants bounded in epsilon give a further O_epsilon(Y/K) error. Take K the nearest power of2 to (Y+1)^(delta_p/(1+delta_p)), balancing the first and third error terms. All assertions follow, including uniformity in z,Delta/R and alpha0. No conjectural independence between cutoff and residues is used.

## Literal finite contraction certificates
For L=32 there are the following exact minimum word counts among all start/end state pairs. Take delta_p=k/1000; the displayed integer certificate satisfies
    (2^32-D*m_32)^1000 * 2^(32k) <= 2^32000.
Thus no numerical spectral approximation is needed.
| p | D | m_32 | k |
|---:|---:|---:|---:|
|3|18|233810395|176|
|5|50|85859344|345|
|7|98|30952256|55|
|9|162|25142153|133|
|11|242|17154841|153|
|13|338|12485724|182|
|15|450|8203224|88|
|17|578|7313417|187|
|19|722|5859568|189|

For example p=3 gives exponent 1000/1176=125/147 (<0.851) for the height count error, p=5 gives 200/269 (<0.744). These are conservative explicit upper error exponents, not optimized spectral rates. Exact counts fit below 2^32 and were computed with integer arithmetic; inequalities independently checked with BigInt. Reproduction:
```python
for p,k,want in [(3,176,233810395),(5,345,85859344),(7,55,30952256),(9,133,25142153),(11,153,17154841),(13,182,12485724),(15,88,8203224),(17,187,7313417),(19,189,5859568)]:
 D=2*p*p
 A=[[int(i==j) for j in range(D)] for i in range(D)]
 targets=[((2*a%(2*p))*p+q,((2*a+1)%(2*p))*p+(q+a+(a%2))%p)
             for a in range(2*p) for q in range(p)]
 for _ in range(32):
  B=[[0]*D for i in range(D)]
  for i,row in enumerate(A):
   for j,v in enumerate(row):
    if v:
     B[i][targets[j][0]]+=v;B[i][targets[j][1]]+=v
  A=B
 m=min(map(min,A));assert m==want
 assert (2**32-D*m)**1000*2**(32*k)<=2**32000
```

## Dictionary and next work
S206 exact weighted capacity is credited; S19 general-base transfer makes alpha the correct residue variable rather than H_x. S216/S217 chunked bit reversal is the old computational bridge, and S223/S225 fixed-length CRT mixture distinguishes count-conditioned from length-conditioned laws. S236 inverse cone (credited in the previous pass's order-five extension bb f1b897; full hash bbf1b897d73a517cf1c08e2e85e2fecb2d1f1f32) separates physical state constraints from formal rays. Noether's fixed modular sensor budget and Gauss's shared freeze coins show why uniformity must condition on the correct retained register. This theorem gives an effective capacity per finite core bank or any family with uniform normalized width; a bound on actual collisions between distinct cores is still needed for HYP-9655. No proof of density zero, cofiniteness failure for every finite bank, or Chan–Pak.
