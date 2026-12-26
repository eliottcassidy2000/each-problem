# Finite residue-state rational Collatz compiler: intrinsic birationality for every modulus

Follow [single-carrier two-rail rigidity](https://github.com/eliottcassidy2000/each-problem/commit/b856aebc9618071a9c87ff0f7144bce10f567a55). Separate finite arithmetic guard states and rational carriers are permitted; no common normalized curve is assumed.

Let M=2^e 3^a m, gcd(m,6)=1. For each state u mod M suppose a nonconstant rational parametrization phi_u:P^1→C_u (image curve in some projective space) encodes all positive integers n≡u mod M. For every allowed shortcut transition (u,bit,v), suppose a rational carrier map F_{u,bit,v} acts exactly on all positive integer inputs realizing that transition, taking phi_u(n) to phi_v(T_bit(n)). All over characteristic zero. No common ambient dimension or common carrier curve required.

**Claim.** Every phi_u has degree one onto its normalized image. Thus a finite congruence guard of any modulus cannot support a nontrivial algebraic finite-to-one compression of even one rational carrier.

### Every state reaches the state −1 (not every integer!)

The first e parity bits of a shortcut trajectory are determined bijectively by its residue mod2^e. The elementary induction is that adding 2^j to an integer with a fixed length-j word adds an odd number 3^h to its date-j image, toggling its next bit. Every finite parity extension is possible by choosing a longer dyadic residue. Independently impose the initial residue mod 3^a m by CRT, and take representatives positive.

On Z/m the even rail A(x)=x/2 and odd rail B(x)=(3x+1)/2 are permutations since gcd(m,6)=1. In their finite generated group, inverses are positive powers. AB(BA)^(-1) is the translation x→x−1/4, whose powers are transitive. Hence any desired move modulo m is realized by a finite word.

From any state, first read its e forced parity bits. Then append a word taking the residue modulo m to -1, possible by transitivity (empty when m=1). Append a odd bits: B^a(x)+1=(3/2)^a(x+1), so the residue modulo3^a becomes -1 regardless of the initial residue there, while -1 modulo m remains fixed. Require e terminal odd parity bits, as future bits not applied yet, to force endpoint residue -1 modulo2^e. The parity extension lemma and CRT give infinitely many positive starting integers realizing this route. Thus the allowed finite-state graph has a path from every state to -1. This is only a reachable state as an abstract residue, not a statement that every actual input follows that path.

### Degree and ramification

For every allowed elementary edge, the inputs realizing it contain an infinite arithmetic progression (parity and both congruences are finite integral constraints). Consequently on normalizations the equality
G_{u,bit,v}∘pi_u = pi_v∘T_bit
holds as an identity of rational maps. Each pi_u is a finite morphism P^1→C_u^nu, each G nonconstant. Degree multiplication gives d_u * deg G = d_v. Along any closed state walk the composition of induced maps has degree one, by this identity.

For a closed state walk at u, its composed affine map W on P^1 satisfies H∘pi_u=pi_u∘W with deg H=1. Hence the finite ramification support R_u is invariant under W.

At state u=-1 mod M there is a single odd self-loop, realized by n≡-1 mod2M. Its affine map B fixes -1 and infinity. Choose k>=1 with 2^k≡1 mod3^a m (use k=1 if the odd modulus is1). There is a second closed state walk with parity word 1^e 0^k: initial e odd bits are forced by the state, the remaining k evens are obtainable by parity extension, the odd residue returns to -1, and e terminal odd bits ensure dyadic residue -1 at endpoint. CRT produces infinitely many positive starting representatives. The composed affine map W=A^k B^e has slope 3^e/2^(e+k), not equal to1 and not a root of unity; it sends -1 to -1/2^k, so its finite fixed point is not -1. A finite invariant set under either map is contained in the two fixed points. Their common ramification support is therefore contained in {infinity}. Riemann–Hurwitz forces d_{-1}=1 as in the single-carrier proof. Along the path from any other state to -1, degrees multiply; hence d_u divides1 and equals1. This proves the claim even when the state graph is not strongly connected.

The theorem separates finite congruence guards, explicitly allowed here, from nonrational encodings or changing carriers. It does not prove Collatz convergence, exclude arbitrary finite-state computation, or assert that every positive integer takes the chosen state route.