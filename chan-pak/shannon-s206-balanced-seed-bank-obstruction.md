# Complete balanced-seed grammar, a fixed-bank obstruction, and the partial converse clock
Rotation 134/5413, S206. Sources [root obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-oz-noncofiniteness/ROOT_OBSTRUCTION.md), [root residue capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-residue-capacity/ROOT_RESIDUE_CAPACITY.md), [exact modular image](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/exact-modular-image/DYADIC_SURJECTIVITY.md), and KP Nov06 S13 THM-4888. S206 excluded the root+JJ bank using the mod3 deficit; here the same obstruction extends to EVERY finite balanced-seed bank (and descendants), with no restriction on the number or choice of balanced sources. General finite banks and Chan-Pak are still open.

## 1. Grammar of actual balanced sources
Use chronological O,Z,J transitions from root (h,R,e,d)=(1,2,0,1):
O:(h,2R,0,d), Z:(h-e+R,2R-d,d,d), J:(h-e+R,h+R,h-e,h).
The reachable state invariants h,d odd, R-e even, R>d, 0<=e<=d, h>e follow immediately by induction (initial values; J increases h past its new e and sets d'=h). We claim h<=R always and give its equality states.

Let delta=h-R. O gives delta'=h-2R<=-R<-d; J gives delta'=-e; Z gives delta'=delta+d-e. At a predecessor ending O, the preceding strict negative bound for delta makes Z still negative. At one ending J, the exact new delta=-e_old and d-e=e_old cancel, so Z gives zero. At a predecessor ending Z, e=d and delta is preserved. At the root, delta=-1 and d-e=1, so Z gives zero. Also e=0 iff at root or after O, since h>e ensures J gives a positive e. This simultaneously proves h<=R and the exact equality word condition:
- pure nonempty Z^k;
- any word W J Z^k with k>=1;
- J alone or W O J.
These are chronological word patterns, not unique-state claims.

Now call a source balanced if R=2d. The root is balanced. No last O can yield a balanced source because R_old>d; no last Z can, because 2R_old-d=2d would make 2R_old=3d with d odd. Hence every nonroot balanced source ends J, and its immediate predecessor has h_old=R_old. For it
h'=2h_old-e_old=d'+e', e'=h_old-e_old, d'=h_old.
In particular **h=d+e and e even with 0<=e<d** at every balanced source. In fact e>0 for the nonroot balanced sources. The equality word description supplies normal forms for every balanced source: Z^k J (k>=1), J J, or W O J J, by the exact chronological rewrite JZ=OJ applied repeatedly to W J Z^k J. In these forms the pairs (d,e) include:
- Z^k J: (2^k+1,2^k) by direct iteration;
- W O J J: (h_W+2R_W,2R_W).
No converse forms need be assumed: these are actual words. Different forms may coincide (ZJ and JJ already do).

## 2. Finite balanced-bank noncofiniteness
Root H(m)=1+2m-Q(m), with Q recurrence exactly as in S206. Each balanced source has
H_s(m)=d H(m)+e(1-(m mod2)).
Thus all odd parameters land in 0 mod d, and all even parameters in e mod d. For d>1 neither is 1 mod d, since e is even and 0<=e<d. This exact restriction is stronger than a generic two-residue capacity test because it identifies a SINGLE simultaneously excluded residue for ALL nonroot balanced sources, regardless of their divisibility patterns.

Take any finite bank of balanced sources, their O/Z-tail descendant seeds, and arbitrary physical d=1 seeds. Let L be the odd lcm of d>1 for the finitely many balanced ancestors, with L=1 if none. Each descendant image lies inside its ancestor image by concatenation; every physical d=1 image is contained in the root image (S206). On the odd class 1 mod 2L, all nonroot balanced ancestor images are absent. Even adjoining the root therefore leaves at least
((1-ln2)/(2L))X-O_L(X^(1-delta_L))
missing odd values <=X, applying the root residue capacity, its exact converse involution, and the effective fixed-modulus mixing from [rotation KP S13](https://github.com/eliottcassidy2000/each-problem/commit/5b42f398383baaccfcf5559ccf93ed5ab862ac0e). For L=1 use delta=1/2. This proves an unconditional positive relative missing mass for every such fixed bank and identifies the obstructing class; no finite census is involved. It includes banks with nominal mean far above 1. This scope is only balanced ancestors / d=1, not arbitrary repeated J/J-born seed families.

## 3. Exact log-periodic mass of the partial converse
The root T involution in S206 preserves H(m) and acts within each bit length. For m>=2, T(m) parity is 1 minus the second-most-significant bit of m. Hence T preserves m parity iff the low bit is the complement of the second high bit. For nonroot balanced source e>0, H_s is preserved by T on exactly this subset. Cross-parity T pairs give distinct scalars separated by e and, since 0<e<d, the two parity images are disjoint mod d.

Let S(Y)=# {m>=2:H(m)<=Y, m and T(m) same parity}. Put Y=lambda 2^k, 1<=lambda<2. For 0<l<h define area A_(l,h)(t) of points in [l,h]^2 with xy<=t:
0 below l^2; t ln(t/l^2)-t+l^2 between l^2 and lh; t(1+ln(h^2/t))-2lh+l^2 between lh and h^2; (h-l)^2 above h^2. Set A(t)=A_(1/2,3/4)(t)+A_(3/4,1)(t).
**Theorem:**
S(Y)=Y B(lambda)+O(sqrt Y), uniformly in lambda, where
B(lambda)=(1/4+2A(lambda/2)+4A(lambda/4))/lambda.

Proof: for bit length n, x=m/2^n in [1/2,1), y=1-u(m)/2 in (1/2,1], u the binary radical inverse. Then H(m)/2^n=2xy+O(n/2^n). High and reversed low digits form the uniform area grid on [1/2,1]^2, density 4. Precisely: split the n-1 free bits into two almost equal blocks, fixing x and y up to the rectangle side lengths; there is one point per cell. Same-parity T occurs exactly on the two diagonal squares [1/2,3/4]^2 and [3/4,1]^2 apart from half-open endpoint convention. The monotone hyperbola and the two square boundaries intersect O(2^(n/2)) cells, and the normalized O(n/2^n) strip causes at most O(2^(n/2)+n) additional error by the same grid bound. Thus each shell contributes 2^(n+1)A(Y/2^(n+1))+O(2^(n/2)). All n<=k-1 are full (H<=2^(n+1)-1); their total is 2^k/4+O(1) from half of their parameters. Only n=k,k+1 may be partially used because H(m)>=m+1. Summing gives B. The O(1) special m=0,1 are irrelevant.

The coefficient is genuinely nonconstant. On lambda intervals [1,9/8], [9/8,3/2], [3/2,2], differentiation gives sign of B' equal respectively to sign of -1/4, 2lambda-5/2, 7/2-2lambda (multiply by lambda^2). Thus minimum at lambda=5/4, maximum at 7/4; exact formula evaluates to .32850406697 and .38484582091. At dyadic cutoff B(1)=1/4+ln(9/8)=.36778303566. The fixed-point count of T is O(sqrt Y) by S206. For a fixed balanced seed e>0 and scalar cutoff X, use Y=X/d, with the even cutoff shifted by e/d; this changes parameter counts by O_s(sqrt X) by root capacity (a bounded displacement of Y). Group the same-parity T orbits, keeping other parameters separate. Consequently
I_s(X) <= (X/d)[ln 2 - B(lambda)/2]+O_s(sqrt X), lambda the dyadic phase of X/d.
At X=d 2^k the coefficient is .50925566273/d; uniformly it is at most .52889514708/d. The root alone has stronger full-involution coefficient ln2/2, as established in S206. This is an EXACT leading formula for the mass of the named partial involution, hence an upper bound on distinct values; it is not a proof that all other collisions disappear or that the image density has a limit.

## 4. Finite controls and useful numerical echoes
265720 chronological words through length 11: 24610 balanced words including root, 73817 h=R words; all satisfy the stated conditions. Replay by recursively applying O,Z,J and checking the word suffix conditions. These are words, not distinct isomorphism classes.
Root same-parity parameter counts:
|k|lambda|actual S(Y)|S(Y)/Y|B(lambda)|
|---:|---:|---:|---:|---:|
|12|1|1504|0.367187500|0.367783036|
|12|1.25|1672|0.326562500|0.328504067|
|12|1.5|2212|0.360026042|0.359813847|
|12|1.75|2754|0.384207589|0.384845821|
|16|1|24102|0.367767334|0.367783036|
|16|1.25|26908|0.328466797|0.328504067|
|16|1.5|35370|0.359802246|0.359813847|
|16|1.75|44136|0.384835379|0.384845821|
|20|1|385662|0.367795944|0.367783036|
|20|1.25|430576|0.328503418|0.328504067|
|20|1.5|565936|0.359812419|0.359813847|
|20|1.75|706190|0.384843009|0.384845821|
Replay from Q array, test H(m)<=Y and low bit equal to the complement of second high bit. The d=2^k+1 balance family gives d=3,5,9,17,33,65,... and at k=1,2,4,8,16 the five known Fermat primes. All these arithmetic rungs satisfy the grammar regardless of primality: an echo, not a proof of no additional Fermat prime.

## 5. Three recovered roots and peer bridge
* [March22 KP S20cc](https://github.com/eliottcassidy2000/math/commit/5a198167823769c873d27c3e2614a80a13e42f43): G4 converse quotient three merged classes vs ten at 5; fixed versus paired classes. Here the same converse map is only legal on two diagonal squares, quantified exactly rather than assumed as universal halving.
* [June22 Codex S118](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48713): H=7 reappears in digraph relaxations, hence a realizable source grammar is essential. The proof of h=d+e is an actual reachable-state invariant, not an inequality for arbitrary tuples.
* [July21 death-star S86](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2706-from-death-star-2026-07-21-death-star-s86-gmc2-attempt.md): GMC2 pushforward formulation separates vanishing analytic moments from rotational invariance. Likewise the full asymptotic marginal radical-inverse law does not eliminate the cutoff-dependent phase of a named partial-converse subset.
* Germain S199 full fixed-root-change mass provides a contrasting log-growing count. KP S291 Golay coupled swap support and our S84 C4 flexible zones show when an involution is genuinely confined to a subregister; here the exact grammar supplies a common forbidden target class. Next: identify J-born nonbalanced sources whose gcd-cosets cannot be simultaneously obstructed and price those sources by a genuinely joint image bound.
