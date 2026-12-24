# S279 transfer: source-lattice decoding beats transverse-output rounding

**Proved from the inherited physical block algebra**; exact finite cone controls and an all-size algebraic bound. Source: [S279 Pisot suffix](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/physical/PROOF.md). Its output-coordinate rounding recovers any bounded integer cone seed W<=96 for k>=25 triangle blocks. We show that *input-lattice uniqueness* begins exactly at depth 6 for this cone, and can even survive a non-Pisot block. This distinction is between counting packets and proving they are realizable as tournaments; no general target coverage follows.

## 1. Exact minimal collision budget

An integer source packet (A,W,d), 0<=d<=A<=W, A>=1, is uniquely represented by z=(u,v,w)=(A-d,d,W-A), nonnegative integers, u+v>=1 and sum z=W. For k triangle blocks let
    M=[[3,3,-1],[3,4,0],[1,0,0]],
    r_k=e_1^T M^k,
    a_k=(r_1+r_2, r_1+r_2+r_3, r_2)
where r_1,r_2,r_3 denote entries of r_k, not three distinct depths. The output count is a_k dot z. If two sources collide, their difference q is a nonzero integral kernel vector of a_k. Write q=q^+-q^- with disjoint nonnegative positive/negative parts. Every representing pair is q^++b, q^-+b for a common nonnegative integer vector b. The minimum feasible common scale bound for that difference is exactly
    C(q)=max(||q^+||_1,||q^-||_1)+[q^+_u+q^+_v=0 OR q^-_u+q^-_v=0].
Indeed one extra common u is necessary and sufficient precisely when a side has A=0. The two sides cannot both have A=0 for k>=1 since a_k's w entry is positive. Thus the first collision scale is min_{0!=q in integer kernel} C(q). This is a two-dimensional lattice problem, not a real transverse-width estimate.

For B=96, enumerate q_u,q_v in [-96,96] and solve q_w=-(a_1 q_u+a_2 q_v)/a_3 by exact integer division at each depth k>=1. Keep only |q_w|<=96; exclude zero. The earliest collision scales for k=0,1,2,3,4,5 are respectively **1,3,6,13,31,73**. At k=0 use the direct row (1,1,0). At every k=6,...,25 there is no q with C(q)<=96. This proves injectivity for k=6,...,24; S279's rigorous rational threshold for k>=25 proves all later depths. Hence 6 is the sharp all-future injectivity threshold on the entire integer cone at B=96, not just the observed seed bank. One explicit k=5 collision uses q=(-35,60,-38), z^+=(0,60,0), z^-=(35,0,38), hence source packets (60,60,60) and (35,73,0), with common count 576300. These are formal integer-cone seeds; we do not claim both physical.

For arbitrary B and prescribed N, one can decode directly without rounding the output coordinates: loop u=0,...,B, solve a_2 v+a_3 w=N-a_1 u by extended Euclid; the integer family is v=v0+(a_3/g)t, w=w0-(a_2/g)t with g=gcd(a_2,a_3), if g divides the right side. Intersect integer t with v,w>=0, u+v>=1, u+v+w<=B. It is one interval, endpoints computed by exact floor/ceiling. An empty union rejects; unique packet is decoded; multiple packets are kept. The final actual seed-owner test remains necessary for physical acceptance. No approximate eigenvalue is needed in this decoder.

## 2. The general bounded seed theorem does not require Pisot contraction

For an active one-apex word the inherited matrix is M_w=[[h,b,-1],[c,t,0],[1,0,0]], b=Q+1,c=P+1,t=2^length. Assume its characteristic polynomial f is irreducible over Q. It has distinct roots in characteristic zero. By the source's positive coordinates the Perron root lambda is strictly dominant, with both other roots of absolute value at most rho<lambda. We do NOT need rho<1 for the new input-lattice observation.

For a nonzero difference x in Z^3 of two seeds bounded by W<=B, let s_j=first(M_w^j x), j=0,1,2,...; first three observations have determinant bt !=0 as rows (e_1^T,e_1^TM_w,e_1^TM_w^2), so they are not all zero. Put sigma=h+t and tau=ht-bc+1, so f(z)=z^3-sigma z^2+tau z-t. Define the polynomial
    L_x(z)=s_2+(z-sigma)s_1+(z^2-sigma z+tau)s_0.
For each root alpha of f the coefficient in the recurrence expansion is L_x(alpha)/f'(alpha), by interpolation (or partial fractions of the generating series). In particular
    s_k=sum_{f(alpha)=0} alpha^k L_x(alpha)/f'(alpha).
L_x is a nonzero integer polynomial of degree at most two, since the three observations are not all zero. Hence irreducibility implies its value at lambda is a nonzero algebraic integer, with nonzero integral norm product L_x(alpha), of absolute value >=1.

All s_0,s_1,s_2 are O_w(B); all |L_x(alpha)|<=C_w B. A collision s_k=0 then implies |L_x(lambda)|<=C'_w B (rho/lambda)^k. Multiply by the other two conjugate bounds and use the norm:
    1<=C''_w B^3 (rho/lambda)^k.
Thus a necessary collision scale is
    B >= c_w (lambda/rho)^(k/3).
This yields effective all-future injectivity for every fixed bounded seed bank, even if a transverse eigenvalue exceeds one, provided f is irreducible. The argument is on input differences and uses absolute integer norms, not output-box rounding. It does not imply the same uniform rate for switching matrices.

For the triangle, rho=sqrt(4/lambda), so the collision scale grows at least exponentially with base sqrt(lambda)/2^(1/3), about 2.02, substantially larger than the source output-width base 1/rho. An explicit constant is 1/(109*32^(1/3)): |s_0|<=B, |s_1|<=7B, |s_2|<=41B imply |L_x(mu)|<109B, since |mu|<1. Also |f'(lambda)|<64 and |f'(mu)|>4, the latter from |lambda-mu|>5 and |mu-conj(mu)|=sqrt(3376)/|lambda-mu|^2>58/64. So norm <=32*(109B)^3 (rho/lambda)^k. This constant is deliberately conservative.

A complementary general upper bound on the earliest cone collision is O_w(lambda^(k/2)): there are Theta(B^3) source packets of size <=B, while their possible scalar outputs lie in an integer interval of O_w(B lambda^k) positions. Pigeonhole applies for B a sufficiently large constant times lambda^(k/2). The two proven exponential rates are different; neither exact asymptotic nor optimal uniform bound is claimed.

### The archived first non-Pisot word is still eventually injective

At w=10101010, f(z)=z^3-373z^2+712z-256. The source showed its three roots are positive, in (0,1),(1,2),(256,infty), so the second exceeds 1. But no root is an integer: the first two are between consecutive integers and a Perron integer root would divide the constant 256. A cubic without rational root is irreducible. Hence the new norm theorem applies to this very word. Transverse-output rounding may fail while scalar-to-bounded-source recovery still succeeds at sufficient depth. There is no assertion of scalar injectivity on all unbounded inputs.

## Replay and provenance

For triangle k=1..25 scan 931,200 (q_u,q_v) signed pairs (zero pair omitted), solve q_w exactly; 6,848 have integral q_w in [-96,96]. Compute C(q), obtaining the first-collision scales above and no collision through B96 after k5. Row recursion is
    (r1,r2,r3) -> (3r1+3r2+r3,3r1+4r2,-r1).
One can independently verify every saved witness by dot product, and the all-later-depth part is the cited S279 theorem. k=0 minimum 1 is immediate from same A,W but d distinct (packets (1,1,0),(1,1,1)). This is an exact bounded input test, not a new positive count census.

Three fresh archive lenses:
- [Complement sub-flow fibers](https://github.com/eliottcassidy2000/math/commit/950405800c2c5e2b5ab8d065555085f752271253): a scalar quotient can hide a named fiber; here one recovers the actual input packet by its kernel, not by assuming a flat metagraph bundle.
- [De Moivre spectral sign and discriminant](https://github.com/eliottcassidy2000/math/commit/c2e32dc008b51eb366ee5a9b563a638200ff15fc): conjugates are a real arithmetic resource, here their algebraic norm enforces a lower bound. Its LRC analogies are not used as theorems.
- [Recalibrated weight versus certified configuration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2797-from-kind-pasteur-2026-07-23-kps-s131-recalibration----sni.md): a scalar weight threshold and a named configuration require separate certificates, just as input injectivity and output rounding are different here.

Peer [finite affine register obstruction](https://github.com/eliottcassidy2000/each-problem/commit/77985b8696cd44a3d787fbb6c13dc0aef9328a18) makes the same substantive distinction between an arithmetic register and its physical renewal. Next: close the gap between the two exponential collision scales, perhaps using prime-local integrality of the norm inside the kernel lattice. No arbitrary switching or Chan–Pak result is claimed.
