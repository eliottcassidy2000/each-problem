# Bit-reversal strip bound for exact retained-root response fibers

Transfer 583, index 5230, S199 (2026-11-05). The [S199 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S199.md) asks for physical source-pair coverage. Extend its [rational signed response theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/rational-response-coverage/PROOF.md), which proves every odd signed target for certain rational slopes, but not arbitrary positive parent counts.

**Theorem.** Fix a physical nontrivial rooted source with profile (D,E,U,d) and integers alpha,beta with beta>0. Among its retained-root O/Z descendants of length k, the number of words satisfying

    alpha U' − beta D' = r

for a fixed integer r is O_(seed,beta)(sqrt(k+|r|+1)). Consequently the number of such physical sources (or distinct parent heights of a positive readout comparable to U') through height X is O_(seed,alpha,beta,r)((log X)^(3/2)). This is a limitation on one fixed-root fiber, compatible with exact signed surjectivity when the signed target varies.

## Exact bit-reversal chart

Use O = append sink and Z = append vertex beating only the root, with root retained. They act by

    O(D,E,U,d)=(D,0,2U,d)
    Z(D,E,U,d)=(D−E+U,d,2U−d,d).

For a word eps_0,...,eps_(k−1) in {0,1} (chronological O=0,Z=1), write

    B=2^k, A=sum_i eps_i 2^i, R=sum_i eps_i 2^(k−1−i), x=R/B,
    C=sum_(j<i) eps_j eps_i 2^(i−j−1) + sum_(i=1,...,k−1)eps_(i−1)eps_i.

Then

    U'=B(U−dx), D'=D+A U−d C−eps_0 E
       = A(U−dx)+D+d T−eps_0 E,
    T=A R/B−C
       = sum_(i<=j) eps_i eps_j 2^(i−j−1)−sum_(i=1,...,k−1)eps_(i−1)eps_i.

The first formulas follow by actual O/Z recurrence, including the input E correction on a leading Z. The last expansion follows by multiplying A R/B, canceling the strictly j<i terms. Each positive weighted row has mass at most one and the adjacency sum at most k, so |T|<=k. Changing one bit changes T by at most 4 (two geometric sums each at most one, and at most two adjacency terms). Thus the residual T is Lipschitz in Hamming distance, even though x is not.

The signed equation becomes

    delta (U−dx)=r+beta(D+dT−eps_0 E),  delta=alpha B−beta A.     (1)

Since physical U>=2d>=2, necessarily

    |delta| <= (|r|+beta(D+d k+E))/(U−d)=O_seed,beta(k+|r|+1).

This already bounds the number of candidate A by O(k+|r|), giving an exact short search rather than 2^k enumeration. The next step sharpens the number of *true* witnesses.

## Square-root candidate count

For each sign and dyadic range H<=|delta|<2H, H=2^j>=1, the possible A form a single interval of length O_beta(H+1). Cover this interval by aligned dyadic blocks of length L=2^floor(j/2), so L~sqrt(H), using O_beta(1+H/L) blocks. If L>B use L=B instead (then the entire k-bit bank is one block; the estimates only improve because L²<=H). In any one aligned block of L consecutive A's, all but the log_2 L low bits are fixed. The bit reversals R/B occupy an exact grid with spacing 1/L, shifted by the fixed high bits.

Take two actual solutions in the block. They have |delta_i−delta_j|<=beta L, and |T_i−T_j|<=4 log_2 L. Subtract (1):

    d |delta_i| |x_i−x_j|
       <= beta L U + beta(4d log_2 L+E).

Hence the total span of the *solution* x-values in this block is O_seed,beta(L/H). A grid of spacing 1/L has at most O(1+L²/H)=O_seed,beta(1) solutions in that span. Therefore the entire dyadic band has O_seed,beta(sqrt H) solutions. Summing this geometric bound up to the delta cutoff, and including delta=0 (at most one A), proves the theorem. No distribution or independence heuristic is used.

Finally U'=B(U−dx)>=B(U−d) and the positive parent readouts of the archive dominate U', so k<=log_2 X+O_seed(1) when constrained by height. Sum sqrt(k+|r|+1) over that k range. This proves the uniform subpolynomial scarcity for any particular signed target and seed.

## Two signs cannot share a parent in the unit-deletion replacement

For the archived replacement n=3D'+12U'−2, L=3D'−4E'−2U', a fixed unit-deletion seed has E' in {0,1}, including the standard t. If the same parent n admitted L=+1 and L=−1 from two such descendants, subtract parent equations to get delta D'=−4 delta U'. The signed response would then change by −14 delta U'−4 delta E', which cannot equal 2 when delta E' is −1,0,1. This excludes even different words and different lengths, as long as E' is a unit boundary count. On the [returning-clock face](https://github.com/eliottcassidy2000/each-problem/commit/14689e2551bd6471381379d027464ea4b71da5e8) f=p=0, we also have n=58e+15epsilon, so equality across opposite signs would require 58 dividing30. No. A common-parent compiler must escape both of these restricted fibers, or change readout.

## Replay

The exact identity has been checked on every O/Z word through depth 12 from three physical seeds, including nonzero E and nonunit d, and all slope/target readouts below. Use scaled integer T_B=B*T rather than rounding.

```js
const step=([D,E,U,d],z)=>z?[D-E+U,d,2n*U-d,d]:[D,0n,2n*U,d];
const seeds=[[1n,0n,2n,1n],[3n,1n,3n,1n],[9n,3n,9n,3n]];
let checks=0;
for(let base of seeds)for(let k=1;k<=12;k++)for(let A=0n;A<(1n<<BigInt(k));A++){
 let B=1n<<BigInt(k),eps=Array.from({length:k},(_,i)=>(A>>BigInt(i))&1n),R=eps.reduce((x,z)=>2n*x+z,0n),C=0n;
 for(let i=0;i<k;i++){if(i)C+=eps[i-1]*eps[i];for(let j=0;j<i;j++)C+=eps[j]*eps[i]*(1n<<BigInt(i-j-1));}
 let TB=A*R-B*C,[D,E,U,d]=base,[D1,E1,U1,d1]=eps.reduce(step,base);
 if(U1!==B*U-d*R||B*D1!==A*U1+B*D+d*TB-B*eps[0]*E||TB>B*BigInt(k)||TB< -B*BigInt(k))throw Error("chart");
 for(let [a,b] of [[2n,3n],[4n,5n],[6n,7n]]){let r=a*U1-b*D1,delta=a*B-b*A;if(B*r!==delta*U1-b*(B*D+d*TB-B*eps[0]*E))throw Error("readout");}
 checks++;
}
console.log(checks);
```

24,570 word checks (three readout identities each). This does not claim the bound is sharp; exact signed coverage remains compatible with few witnesses per depth.

Three archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [prime-local boundary carry](https://github.com/eliottcassidy2000/math/commit/2914e7115b3bb834cea938cf4c082999d2dc2d61). The peer's [uniform positive affine compiler](https://github.com/eliottcassidy2000/each-problem/commit/b4287f199b50828e74e62c58cc6d0218e40019c4) separates modular freedom from physical height. The bit-reversal method is a small dyadic analogue of lattice-point strip estimates, not a Gauss-circle or Hardy conjecture result.

Next: see whether the square-root bound can be strengthened to O(1) per dyadic depth, or use a last-J decomposition to control genuinely growing deletion sidecars.
