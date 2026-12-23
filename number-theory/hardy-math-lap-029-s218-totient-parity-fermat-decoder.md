# S218: inverse-totient parity reads Fermat prime positions and dyadic supplier primes

[Archived S218 dyadic repair classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/totient/DYADIC.md) gives every preimage of Euler phi at 2^a q for odd prime q. We retain its complete supplier/Fermat-prime structure and derive an exact generating-function receiver, a parity-only inversion, and an eventual multiplicity classification.

## Theorem

Let M_q(a)=#{n>=1:phi(n)=2^a q}, with a>=0. Define formal series

    J_q(x)=sum_(j>=1, 2^j q+1 prime) x^j,
    P(x)=product_(t>=0, F_t=2^(2^t)+1 prime)(1+x^(2^t)).

If q is a Fermat prime, write h=log2(q-1); otherwise omit all q-specific correction terms. Then the exact identity over Z[[x]] is

    sum_(a>=0) M_q(a)x^a =
      (2-x)/(1-x) * [ P(x)J_q(x)
                     + [q Fermat] x^h P(x)/(1+x^h) ].     (1)

1. **Parity decoder.** Reducing modulo 2, the multiplicity parities alone determine the entire prime-supplier stream J_q once the Fermat-prime positions are supplied. For a fixed non-Fermat q with at least one supplier, the converse is equally exact: knowing its J_q stream, multiplicity parities determine every Fermat-prime position. The coefficient of x^(2^t) of the recovered P is precisely [F_t prime].
2. **Microcosmic 240/480-independent 32-step stencil.** The first five Fermat primes have exponent weights 1,2,4,8,16 and F5 is composite. Thus for non-Fermat q, as long as j+1<64,

       [2^j q+1 prime] + [2^(j-32) q+1 prime]
            = M_q(j+1)+M_q(j-1)  (mod 2),

   with nonpositive supplier indices treated as zero. In particular for j=1,...,32 the actual primality indicator is exactly the XOR of two totient-fiber parities.
3. **Boundedness dichotomy within a ray.** If the ray is nonempty, its multiplicities are bounded iff both the Fermat-prime set and the supplier-prime set for this q are finite. In that case, putting f=#Fermat primes and s=#suppliers, eventual multiplicity is exactly 2^f s + [q Fermat] 2^(f-1). If either set is infinite, M_q(a) tends to infinity. If no supplier and q not Fermat, the ray is identically zero.
4. Every nonzero M_q(a) is at least two. This is a restricted instance of the Carmichael no-singleton condition, not a proof for arbitrary totients.

## Proof

By the archived complete preimage classification, exactly one odd prime power supplies q: either the prime 2^j q+1 to exponent one, at dyadic cost j, or the exceptional q² if q itself is Fermat, at cost h. The other odd primes are a squarefree subset of Fermat primes, each with dyadic cost 2^t, omitting q in the q² branch. Their subset-cost generating function is P, or P/(1+x^h) in the exceptional branch. The residual power-of-two exponent contributes two possible preimages if residual cost is zero (no factor2 or exactly one), and one otherwise. Its generating series is 2+x+x²+...=(2-x)/(1-x). Each preimage has a unique supplier and subset, so multiplication gives (1) without overcounting. The infinite product is coefficientwise well-defined since the exponents grow.

Reduce (1) in F₂[[x]]. Its leading prefactor becomes x/(1+x). Consequently (1+x)M_q/x=P J_q plus the known exceptional term. P has constant coefficient one, hence invertible, proving the supplier inverse. For non-Fermat q choose j0 the first supplier index (recoverable as one less than the first nonzero parity position). J_q/x^j0 is invertible, so P=(1+x)M_q/(x J_q) is exact in formal series. Each subset exponent has a unique binary expansion, so the coefficient at 2^t is the Fermat flag. In particular q=7 has j0=2 (29 prime): if its supplier flags are known through index 2^t+2, its fiber parities through index 2^t+3 suffice to recover that Fermat flag. This is an information identity, not an efficient algorithm for deciding Fermat primality.

Mod x^64, P=(1+x)(1+x²)(1+x⁴)(1+x⁸)(1+x^16)=(1+x)^31 over F₂. F5=4294967297 is composite (641 divides it). No higher Fermat factor can enter below exponent64. Hence (1+x)^2 M_q = x(1+x)^32 J_q = x(1+x^32)J_q mod x^64 for non-Fermat q. Comparing coefficients gives the stencil.

If both prime sets are finite, beyond the sum of all Fermat costs and largest supplier cost every allowed subset contributes one 2-power choice. There are 2^f subsets for each ordinary supplier and 2^(f-1) for the exceptional supplier, proving the eventual constant. If suppliers are infinite, arbitrarily many distinct supplier-only sources eventually fit within every sufficiently large budget, giving divergence. If Fermat primes are infinite and one supplier exists, every finite family of those primes supplies 2^k subsets which eventually all fit (omit q if needed), again giving divergence. Empty rays follow directly.

Finally if any ordinary supplier exists at cost j<=a, then a=j yields the two choices of factor2. For a>j, the empty subset and the subset using F0=3 both fit, each contributing at least one preimage. If only the exceptional branch is available, the same argument applies unless q=3 (where 3 is excluded). But q=3 always has the ordinary supplier 7 at j=1 whenever a>=1. Hence nonempty multiplicity never equals one. QED.

## Independent controls

Exact totient sieve through n=2^20: all 216 targets q*2^a with odd prime q<=97 and 0<=a<=8 agree with (1); 147 direct non-Fermat parity-stencil checks agree with primality. The preimage cutoff is sufficient: for n with r distinct primes, n/phi(n)=product p/(p-1)<=r+1<=log2(n)+1, since the ith distinct prime is >=i+1. The function n/(log2 n+1) increases beyond 2^20 and at that point exceeds the largest target97*256. Thus no larger preimage has been discarded.

The exact control constructs the coefficients of P by ordinary binary subset-sum multiplication, removes the q-factor for the exceptional branch, then convolves with residual vector 2,1,1,...; the independent phi sieve directly counts integer preimages. All-order results are by the classified preimage structure, not by extrapolation.

## Cross-topic dictionary

- The user's recurring five Fermat primes and 32 cutoff now produce an exact two-bit parity receiver on a limited dyadic band. The next unknown Fermat position is literally one binary exponent coefficient; the finite known band must not be extrapolated to all t.
- S14 root-word odd-fibre square staircase and S132 A000568 lowest-digit reader both show that parity of a multiplicity can reveal a structural fixed channel. Here it reveals a supplier-prime stream via exact formal deconvolution.
- The {14,26,34,38} totient repair sequence is now a full inverse-fibre series rather than just an emptiness test; Sierpinski/Riesel questions correspond to supplier existence or nonexistence and are not resolved by the formula.
- Erdős's S44 shifted totient law concerns a statistical limit for phi(n)/n; the present receiver for phi^{-1}(2^a q) is discrete and exact. No distribution of primes is assumed.

The exact formulas do not prove that there are only five Fermat primes or that every nonempty dyadic ray has finitely many supplier primes; the global Carmichael conjecture remains open.
