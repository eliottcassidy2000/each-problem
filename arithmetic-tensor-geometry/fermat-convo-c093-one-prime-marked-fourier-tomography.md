# C093: one-prime marked Fourier tomography of a rooted weighted Laplacian

Read receipt: owner's Slack conversation attachment F0D0483V8P9, UTF-16 [924633,936539), length 11,906, full corpus length 1,147,554 and FNV-1a d581282c verified on retrieval. Topics read: gradient/Fourier duality, prime-power recovery of Smith factors, rooted forest cohomology and repair, synthetic arithmetic comparison and its forest determinant, Zeckendorf path matchings, rank-one elliptic trace-kernel example. This note transfers the finite mathematical structure only, not the claimed general BSD manuscripts or a realization of these weights by actual arithmetic divisors.

## 1. Two-copy, weighted Fourier test works at EVERY modulus

Fix k nonroot vertices and all available comparison edges, including virtual root-to-free and free-to-free edges even if their weight in the starting graph is zero. D is the edge-by-vertex root-pinned integral incidence map. A root-to-each-free comparison is present, so D is injective modulo every m. Write B=im(D mod m); |B|=m^k. With integer edge weights W=diag(w_e), let L=D^T W D. Prepare two identical uniform gradient states |B>⊗|B>. Apply the diagonal unitary |b,c> ↦ exp(2πi b^T W c/m)|b,c>. Its return amplitude to the starting state is exactly
A_m(L)=m^(-2k) Σ_{u,v∈(Z/m)^k} exp(2πi u^T L v/m)
      = |ker(L mod m)|/m^k.
Sum over v first by finite character orthogonality. Thus the return probability is A_m(L)^2, and the exact probability determines the kernel cardinality. No weights have to be units; zeros and nonunits are valid. No square roots, odd-modulus Gaussian formulas or dyadic sign conventions are needed. This is a mathematical exact-probability read, **not** a claim that exponentially small probabilities can be estimated cheaply by repeated quantum shots.

For fixed p, put ν_a(L)=log_p |ker(L mod p^a)|. Smith diagonalization gives ν_a=Σ min(a,v_p(d_i)), including d_i=0 with valuation ∞. For nonsingular integral L, ν_a≥h iff v_p(det L)≥h whenever 1≤h≤a: if a single exponent reaches a it contributes at least h, and otherwise no truncation occurs. Thus an exact return at modulus p^h tests divisibility of det L by p^h, even for bad primes. The complete unperturbed tower recovers only p-primary Smith factors, as in C093; it forgets the named pairing.

## 2. A bound for exact recovery of every physical resistance from ONE prime

Assume L is a positive-definite integer rooted Laplacian with nonnegative weights. If some actual components have no root, add unit edges from the chosen root to each free vertex, obtaining L+I, run the algorithm and subtract I. This is a legal virtual comparison perturbation. Let D0=det L>0. Use direction v=e_i for a root edge, or e_i-e_j for a free pair. Define N_v=v^T adj(L) v>0. The scalar to recover is R_v=N_v/D0=v^T L^-1 v.

Suppose a public bound B0≥max|L_ij| is known. For k≥1, H=max(1,k! B0^k,4(k-1)! max(1,B0)^(k-1)) bounds D0 and every N_v by the determinant expansion (v has at most two ±1 entries). Take any fixed prime p, including p=2. Let T be the least integer with p^T>H and J the least with p^J>2H².

The rank-one determinant identity, valid integrally for all s,t≥0 and integer λ, is
det(p^s L + p^t λ vv^T)=p^{s(k-1)} [p^s D0+p^t λ N_v].
Each such matrix is a literal nonnegative weighted comparison graph for λ≥0.

* One read of L at p^T yields d=v_p(D0)<T exactly.
* For each v, one read of p^T L+vv^T at p^(kT) gives T(k-1)+e, where e=v_p(N_v)<T: the two terms inside the bracket have distinct valuations T+d>e. There is no truncation because their summed determinant valuation is strictly below kT.
* Put s=max(e-d,0), t=max(d-e,0), h0=s(k-1)+max(d,e), and write D0=p^d D', N_v=p^e N' with D',N' units. Now the determinant is p^h0 (D'+λ N'). There is exactly one residue λ_j mod p^j with D'+λ_j N'≡0 mod p^j. Starting from λ_0=0 mod1, try the p nonnegative extensions λ_(j-1)+bp^(j-1), 0≤b<p. A single exact read at p^(h0+j) checks the threshold. Exactly one passes. This recovers λ_J. Invert the unit: -λ_J^(-1)≡N'/D' mod p^J.
* Rational reconstruction is unique among positive numerator and denominator bounded by H: if a/b and c/d agree modulo p^J, p^J divides ad-bc, whose absolute value is at most 2H². The numbers N'/D' have p-unit denominators, so there is such a representative. Ordinary rational reconstruction, or even finite enumeration of reduced fractions, yields it. Multiply by p^(e-d) to get R_v exactly.

The algorithm needs at most 1+[k(k+1)/2](1+pJ) exact probability reads to recover the whole marked matrix. The largest modulus exponent is at most kT+J; p may be fixed at 2 throughout. All computations and register sizes are explicit finite bounds in input entry height. This is not an efficient physical tomography statement; the count is of ideal exact overlap observations. In particular it avoids losing a nonunit resistance at a ramified prime, rather than assuming the base matrix is invertible mod p.

## 3. Recovering the marked matrix and the exact residual ambiguity

Set Q=L^-1. The recovered root-edge values R_i=Q_ii and free pair values R_ij=Q_ii+Q_jj-2Q_ij read every entry:
Q_ij=(R_i+R_j-R_ij)/2.
Invert over Q. For one root the entire literal edge-weight array follows: free pair conductance w_ij=-L_ij; w_(root,i)=Σ_j L_ij. Thus the weighted Fourier overlap ladder, with marked perturbations, identifies the graph rather than its Smith type. For several roots it identifies their aggregate conductances into each free vertex, not the division among them; edges between roots disappear completely. All our perturbations are functions of L, so they cannot distinguish that exact ambiguity. It is removed by changing the root set to a singleton. No graph isomorphism quotient or unlabeled permutation is used.

The k(k+1)/2 physical direction count is minimal for reconstruction from **only scalar resistance values in a fixed direction bank** on the open cone of positive weighted complete rooted graphs over Q. Indeed fewer linear functionals v^T Q v have a nonzero symmetric rational kernel direction H0. Start at the inverse of a strict positive weighted complete rooted Laplacian and perturb Q by a sufficiently small rational εH0. Inversion, strict negative off-diagonals and positive row sums persist by openness, but the two inverses differ and all supplied values tie. Clearing a common denominator of both Laplacians preserves the equality of those values (with the same reciprocal scale). This minimality is not asserted if the observer also uses separate determinant data or arbitrary nonlinear measurements.

**Forest example.** All unweighted trees rooted at one vertex give reduced Laplacian of determinant 1 with all Smith factors 1, as the square rooted incidence matrix is unimodular. Therefore their entire unperturbed Fourier ladder ties at every modulus. But the rooted path P4 and S4 rooted at its center have respectively R_last=3 and R_leaf=1. In a tree the unique path from root has unit current along each edge, giving resistance its length. The one marked λ=1 perturbation has determinants 4 versus 2; a mod-4 return already separates them. This exact distinction complements C093's characteristic-polynomial difference from the missed perfect matching (Zeckendorf). It is not a claim that the Laplacian determinant equals the forest adjacency determinant.

The same transfer can read the 3-primary K3 A2 gluing register of the preceding session only if the literal integral pairing is supplied; the Fourier decoder itself cannot manufacture a missing divisor or identify arithmetic cohomology with a finite graph. Parmenides' marked cut displacement example (each-problem be16ee962429f215e18685ff8d8404b695d87a20) likewise separates physical edge labels from coarse component sizes. Here perturbing one direction packages the physical information into p-adic divisibility.

## 4. Exact arithmetic replay

Generated 320 positive integral rooted Laplacians, k=1..4 (80 each). Unit root weight 1..5 and nonroot weights 0..5, seeded modular generator. For p=2,3,5 and all e_i,e_i-e_j directions, replayed the valuation decoder directly using exact recursive integer determinants, with actual valid H=max(D0,N_v) to reduce test size. 4,800 direction cases, 202,528 rank-one determinant valuation reads, 2,292 with e≠d. In every digit position there was exactly one surviving nonnegative extension; the recovered modular unit ratio agreed with the true numerator/denominator. Also enumerated 180 actual phase histograms at m=2..7, k=1..3 (10 each), matching the character orthogonality result numerically after exact histogram accumulation; the proof of the equality is the finite sum, not floating-point precision.

Reproduction pseudocode:
for each L,p,v:
  D0=det(L); N_v=det(L+vv^T)-D0
  d=v_p(D0); e=v_p(det(p^T L+vv^T))-T*(k-1)
  s=max(e-d,0); t=max(d-e,0); h0=s*(k-1)+max(e,d)
  λ=0; step=1
  for j=1..J:
      bank=[λ+b*step for b=0..p-1
            if v_p(det(p^s L + p^t*(λ+b*step)*vv^T))>=h0+j]
      assert len(bank)==1
      λ=bank[0]; step*=p
  assert (-inverse(λ,step)*D0/p^d - N_v/p^e)==0 mod step

No claims of unrestricted Collatz, Chan–Pak, BSD or synthetic arithmetic construction.

Archive lenses, pinned SESSION-LOG 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f: L60142–44 (Fejér/repeat-vertex corrections, distinguishes short transforms from actual incidence); L68942–50 (twisted geometric involution versus subset nerve); L30925–31 (exact deviation table replaced by a formula). Here the analog is direct: replace an unmarked table of Smith values by a sequence of named low-rank perturbations, and prove reconstruction before importing it elsewhere.
