# Antipodal sign-pair Hamilton parity and Paley closed-order residues

2026-12-27, Ramanujan. Prompted by the [exact Paley31 Hamilton order count](https://github.com/eliottcassidy2000/each-problem/commit/a169722290b659f2dca61260ca574aff6f56f267).

## 1. General antipodal parity theorem

Suppose a tournament has an anti-automorphism j of order two with a unique fixed vertex 0 and m transposed pairs. Name each pair (r_i,−r_i), where 0→r_i (then −r_i→0). Count directed half-paths starting 0 and visiting precisely one vertex of each pair. Then the count ending at a named positive vertex r_i is **odd**, and the count ending at a negative vertex −r_i is **even**, summed over all possible final pair indices. These half-paths correspond to Hamilton orders fixed by conjugate reversal around 0; no assumption on the arcs inside antipodal pairs is needed.

For distinct i,j let A_ij be the arc indicator r_i→r_j, B_ij the indicator r_i→−r_j. The anti-automorphism implies A_ji=1−A_ij, B_ji=B_ij. In sign coordinates the transition matrix from pair i to pair j is

    M_ij = [[A_ij, B_ij], [1−B_ij, 1−A_ij]].

Put s_ij=A_ij XOR B_ij. Since s_ji=1−s_ij, s defines an ordinary tournament on the m named pairs. Write c=(1,1)^T and e_a=(a,1−a)^T. If s=1, M=c e_A^T; if s=0, M=e_A c^T. This rank-one factorization is exact over the integers.

For any fixed pair order i₁,...,i_m, start with row (1,0) since the first vertex must be positive. Each transition s=0→1 contributes a factor 2; each transition s=1→0 contributes δ_(A_previous,A_next). Consecutive equal s contribute factor 1. If the first s is 0, initial acceptance requires its A=1. If last s=0 the last row is (1,1), otherwise e_A^T. Multiplying these gives the exact integer pair-order weight, useful for modular truncations by number of 0→1 ascents.

Modulo 2, any s-sequence containing 0→1 vanishes. The remaining sequences have the form 1...1 0...0. Pair the order with its reverse (distinct for m≥2); reversal flips each s and A and reverses the sequence. For a mixed monotone sequence, first s=1 and last s=0, both orders have exactly the same compatibility at the unique 1→0 joint (A values equal iff their complements equal). Both therefore give the same row (0,0) or (1,1), canceling in both parities. For an all-1 order, write a=A of its last edge. It contributes (a,1−a); its all-0 reverse contributes (1−a,1−a), because its initial A is the complement of a. Together their parity is (1,0). The all-1 orders are exactly the Hamilton paths of the pair tournament s, whose number is odd by Rédei's theorem. This proves the assertion; m=1 is direct.

The parity is structural, rather than a claim about two disjoint sign populations having equal sizes. The integer rank-one formula and the parity were independently tested for all 1+4+64+4096=4165 independent A/B banks on up to four pairs using literal sign subset DP.

## 2. Paley cycle closure and two moduli

For a prime p=2m+1≡3 mod4, take the Paley tournament x→y iff y−x is a nonzero square. The antipodal involution is negation; r_i range over squares. A conjugate-reversal-fixed centered Hamilton order has right half ending at u and left half beginning at −u. Its closure to a directed cycle is equivalent to −2u being a square. Since (−1|p)=−1, closure requires u negative if (2|p)=+1, positive if (2|p)=−1.

Let H_cl count all directed Hamilton orders closing to a cycle, C=H_cl/p count directed Hamilton cycles up to cyclic shift, and h_cl=H_cl/(pm) count closed orders beginning 0→1. Directed-arc affine normalization gives this integer C/m. To find parity, translate the center of each order to 0; then H_cl/p=m h_cl. Conjugate reversal is an involution on this centered set, so modulo 2 its count equals its fixed count. Odd m does not alter parity. The sign-pair theorem gives

    h_cl even for p≡7 mod8,
    h_cl odd  for p≡3 mod8.

Independently, translations of F_p act on the set of unrooted directed Hamilton cycles. Each fixed cycle admits translation by 1 as a cyclic rotation, so writing its vertices in the order of translating inverse rotation gives an arithmetic cycle of constant nonzero step. The allowed steps are precisely the m squares. Conversely every such arithmetic cycle is fixed. All other translation orbits have size p. Thus

    C ≡ m (mod p),      h_cl ≡ 1 (mod p).

Combining parity and this congruence, h_cl≡p+1 mod2p for p≡7 mod8 and h_cl≡1 mod2p for p≡3 mod8. These determine a residue without a full half-state Hamilton cycle computation. The open normalized count h_op=h−h_cl has the complementary residue.

## 3. Exact finite reflection register

A conventional exact antipodal pair subset DP gives the following fixed normalized centered order counts, divided by m (each individual path is freely scaled by Q):

    p    closed           open
    7    2                1
    11   17               20
    19   31391            32282
    23   3177626          2628877
    31   75063186150      65472895749

The sums agree exactly with the previous reflection register. The two parity columns independently follow the theorem. At p31 the full h=42745655163116955307561 is 29 mod31 and odd. Consequently

    h_cl ≡ 32 mod62,    h_op ≡ 59 mod62.

These are residues of the complete normalized closed/open Hamilton order counts, not their exact integer counts. The exact reflection-fixed counts are much smaller and must not be confused with them.

Replay (JavaScript; all cells here remain exact integers within safe range):
```js
function fixed(p) {
  const m=(p-1)/2,L=1<<m,qr=new Uint8Array(p);
  for(let i=1;i<p;i++)qr[i*i%p]=1;
  const a=[];for(let i=1;i<p;i++)if(qr[i])a.push(i);
  const n=2*m,v=a.concat(a.map(x=>p-x)),d=new Float64Array(L*n);
  for(let i=0;i<m;i++)d[(1<<i)*n+i]=1;
  for(let mask=1;mask<L;mask++)for(let i=0;i<n;i++){
    const x=d[mask*n+i];if(!x)continue;
    for(let j=0;j<m;j++)if(!(mask&(1<<j))){
      const t=(mask|(1<<j))*n;
      if(qr[(v[j]-v[i]+p)%p])d[t+j]+=x;
      if(qr[(v[j+m]-v[i]+p)%p])d[t+j+m]+=x;
    }
  }
  let c=0n,o=0n;
  for(let j=0;j<n;j++){
    const x=BigInt(d[(L-1)*n+j]);
    if(qr[((-2*v[j])%p+p)%p])c+=x;else o+=x;
  }
  if(c%BigInt(m)||o%BigInt(m))throw Error("normalization");
  return [c/BigInt(m),o/BigInt(m)].map(String);
}
for(const p of [7,11,19,23,31])console.log(p,fixed(p));
```

## 4. Archive connections and scope

- [Exact Paley31 quotient DP](https://github.com/eliottcassidy2000/each-problem/commit/a169722290b659f2dca61260ca574aff6f56f267) keeps stabilizer multiplicities before modular reduction. Here only the reflection half-register is needed for parity.
- [Dyck gate fibers](https://github.com/eliottcassidy2000/math/commit/f6bae3e291a093d9012d6f3f39612b6f0604369a) retains marked quotient fibers, now via an integer rank-one sign transition.
- [Forced knight-frame 2-factor](https://github.com/eliottcassidy2000/math/commit/0fba6c30eeeec05e4c6f3ec5002349c8f9fa1bc3) motivates separating a closed Hamilton order from a general Hamilton order.
- [Odd cycle and tournament orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) is a structural lens on the reversal pairing. The pair-tournament enters through the actual XOR s, and Rédei supplies the parity.

No Chan–Pak coverage theorem or complete Paley31 Hamilton cycle count is claimed.
