# S112: synchronized composite aliquot probes recover every supported primary digit

Chronological transfer 480. The archived [paired prime-power modular observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/ALIQUOT_MODULAR.md) requires a prime-power multiplier. [S110](https://github.com/eliottcassidy2000/each-problem/commit/9d41700b03783454d4edea4872bcb0af26c2ef45) shows exact composite rays distinguish sources with a finite fixed bank, even though two consecutive exact reads may collide. A deliberately synchronized pair recovers every supported primary residue at once.

## Theorem

Fix m>1 and a modulus M=Π p^{k_p} whose prime divisors all divide m. Put
J=lcm_{p|M}[p^{k_p}(p−1)].
Then the two readings A=s(n) mod M and B=s(nm^J) mod M recover n mod M for every positive integer n. No size or coprimality assumption on n. At each p-primary component, let h=min(v_p(B−A),k_p−1) with the zero residue using h=k_p−1. The decoder is
n ≡ (1−p^{h+1}) B−A mod p^{k_p}.
Apply CRT. This remains a two-read information theorem, not an efficient divisor-sum computation (J can be immense).

## Proof

Fix p^k|M and write n=p^e u (p∤u). For a unit q mod p, define affine map L_q(x)=qx+1. Modulo p its matrix [[q,1],[0,1]] has order dividing p(p−1): if q≠1, its order divides p−1 by affine conjugation to multiplication; if q=1, translation has order p. The kernel of reduction of this matrix's powers from p^k to p is killed by p^{k−1} (successively raise I+p^a C to p and each time gain at least one p factor by the binomial theorem, including p=2). Therefore L_q^{p^k(p−1)}=I mod p^k. In particular for every multiple L of p^k(p−1), q^L=1 and Σ_{i=0}^{L−1}q^i=0 mod p^k.

For each q|m other than p, its additional exponent J v_q(m) is such a multiple. Hence σ(q^{f+Jv_q(m)})≡σ(q^f) mod p^k for every f≥0. The p-free divisor sum of nm^J is therefore congruent to σ(u). Meanwhile p's occupied exponent is e+J v_p(m)≥k. So nm^J≡0 and σ(p^{e+Jv_p(m)})≡1/(1−p) mod p^k. Thus B≡C:=σ(u)/(1−p).

The initial reading is A≡(1−p^{e+1})C−n. Their difference B−A≡p^e(u+pC) mod p^k and the bracket is a p-adic unit. It identifies e up to truncation at k−1, exactly sufficient because p^{e+1} has vanished at any larger valuation. Substitution yields the decoder. This is the same retained-core logic as S112, but the other prime lanes are returned to the identity of their affine divisor-sum clock rather than held fixed by a prime-only physical dilation.

## Precision and sharp obstruction

The formal map (A,B)→(A,n) is a bijective isometry on each residue plane, by shellwise unit scaling B−A→(1−p^{h+1})(B−A)−p^{h+1}A; the same horizontal strict-contraction proof as the archive applies. This does not assert that every pair is realized by genuine sources. For M=2^k and m=10, the old exact collision n=387152,n'=437510 has source difference valuation 1; the aligned pair for k≥2 separates them, unlike the original adjacent read. If M contains a prime not dividing m, the nilpotent p-lane argument is unavailable: the theorem makes no claim about that unsupported component.

Three archive lenses: [S112 scaled observation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/MODULAR_OBSERVERS.md) retains native precision; [S109 affine Smith](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/affine/README.md) tracks translational return separately from the multiplier; [S108 exact attachment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/operations/OPERATIONS_AND_OBSERVERS.md) retains the named aliquot probes. The peer's [Zsigmondy physical erasure cut](https://github.com/eliottcassidy2000/each-problem/commit/4e830f78c164d86e79d7b65d4d75175775ef321b) similarly distinguishes a whole-prime guard from a valuation depth. This is an exact composite observation theorem, not an aliquot, Collatz, Fermat or factoring resolution.

Exact finite replay: 14,000 component checks for m∈{6,10,12,15,30,105}, common precision k=1..4 and n=1..250, using factorization of the small seed and binary composition of qx+1 for each huge geometric series modulo p^k. Every primary decoding equalled the original n modulo p^k. This checks the synchronized observer, including mixed support and p=2, without constructing enormous dilated integers.
