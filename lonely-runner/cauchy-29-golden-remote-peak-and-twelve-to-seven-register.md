# The 29-denominator remote peak, the golden seventh-power clock, and the two twelve-to-seven quotients

Two exact source bridges: [Littlewood's nonlocal AP/V* split](https://github.com/eliottcassidy2000/proven-conjectures/commit/117a0281a37719d60fbf6816d58f412cbea67d2d), and the archived [golden 29/105/210 Euler clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/golden_29_105_210_euler_clock_20261205/README.md). Also [rational three-cycle audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/quadratic_29_16_cycle_audit.out), and [golden denominator ideal](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/difference_visibility_norms_20261004.out). The following joins the modular physical safe-time observer with the actual quadratic reduction, while distinguishing the twelve tournament classes themselves from a different twelve-object register.

## 1. A literal inverse-slot rule at prime 29

Put p=29, Q=F_p^×/{±1}, with sign representative 1,...,14. For any collection S of integer speeds all prime to p, at t=j/p with j a unit, the safety is at least 2/p iff the speed sign class [j^−1] is not in the represented speed classes [S]. Proof: each distance ||v j/p|| is an integer multiple of 1/p, and is exactly 1/p iff vj≡±1 mod p. Thus this is an inverse missing-slot equivalence, not a continuous-time theorem.

For AP={1,...,13} the missing class is [14]; its inverse is [2]. For V*={1,...,11,13,24}, 24≡−5, so there are exactly **12** distinct marked speed classes, missing [12] and [14]. Their inverses are [12] and [2]. All four named times in the latter set really have safety exactly 2/29 (integer residue replay; speeds 5 and 24 both active at ±12, speed 1 at ±2). The continuous source independently proves ±12/29 is the first remote peak, not merely some modular safe point.

There is an exact arithmetic relation between the two surviving time classes:

    [2]^7 = [12],    [12]^2 = [1],    [24]·[12]=[2].

In F29, 2^7=12, 12²=−1, and 24×12≡−2. The first identity means the remote time class is the unique involution of the order-14 sign quotient, and is the seventh power of the old grid-time class. The second identity explains why removing speed class 12 creates its own inverse discrepancy. The third says the old and remote phases are consecutive along the same golden seven-step lane: 24 is the root of X²−X−1 with order7 modulo29. This is a sharper relation than just sharing denominator29.

The two literal active speed marks at 12/29 are 5 and24, with residues +2 and −2. They are opposite sign representatives of the SAME modular speed class, but their actual velocities differ: +5 and −24, whose magnitude sum is 29. Keeping the lifts rather than only their sign quotient yields the exact extra volume derivative 2(1/5+1/24)=29/60 from the source theorem. The modular class alone cannot recover those two real slopes. This is exactly the discrete-to-continuous missing mark.

## 2. The quadratic -29/16 reduction and its two different actual clocks

Modulo29, f(x)=x²−29/16 is squaring, because 16 is a unit. The archived rational AP 3-cycle reduces to {20,23,7} in F29 and the golden eigenvalue 24 lies in the other 3-cycle {24,25,16}. The order-seven subgroup H=<24>={1,24,25,20,16,7,23}; the sign quotient has two golden seven-orbits, the represented H and its other coset.

The old time residue 2 squares as 2→4→16→24→25→16, entering the golden 3-cycle after exactly two steps in F29. The new residue 12 (or 17) squares as 12→−1→1→1, entering the fixed-point component after two steps. Thus the first nonlocal peak distinguishes *two different quadratic basins* even though it lies one golden step away from the old time residue in the sign quotient. In the sign quotient their preperiod is one; the missing distinction in the full field is one sign bit. This is finite arithmetic, not a semiconjugacy of the real LRC flow with the quadratic rational dynamical system.

The twelve V* speed classes themselves are forward invariant under squaring in Q. Its image is the seven recurrent classes H, no missing class lies there. Before deletion the doubling map on the cyclic group of order14 has one extra leaf per recurrent class. Deleting [12] and [14] removes the leaves attached to [1] and [7] respectively. Hence the literal twelve-state graph comprises:
- one fixed recurrent class (no leaf);
- one three-cycle containing the rational reduction of the archived AP cycle, with two leaves;
- the golden three-cycle, with three leaves.

In contrast AP has thirteen distinct classes, with only the leaf [14] deleted. This is a finite (13→12) loss of one physical alias, not one of the 12 five-vertex tournament classes.

## 3. What the twelve tournament classes do and do not share

Exact independent canonicalization of all 2^10 labelled five-vertex tournaments by 120 permutations, and direct Hamilton-path census, gives twelve ordinary classes with precisely seven H values:

    H       1  3  5  9  11  13  15
    classes 1  3  2  2   1   1   2

Thus A000568(5)=12=4·3, and its physical Hamilton-value quotient happens also to be a twelve-to-seven map. The square-return quotient on the twelve V* speed classes is likewise twelve-to-seven, but its fiber multiplicities are five pairs and two singletons. The two marked maps CANNOT be identified by any relabeling respecting fibers, because the H=3 tournament class fiber has multiplicity three. This is the precise obstruction to turning the numerical 12 and 7 echoes into an isomorphism. The actual golden/29 modular link above is instead an exact shared phase carrier.

For the other requested small residues the [A000568 low binary digit proof](https://github.com/eliottcassidy2000/each-problem/commit/3336794675d5568f352ea87ee3503fafd507115f) distinguishes the 2-primary normalization from the number of unlabeled classes. Neither the common twelve-object count nor the period-three rational cycle resolves Chan–Pak, Moore57 or Collatz.

## Reproduction

At p=29 use exact residues. Partition F29^× into sign pairs and retain the actual speed representatives when computing clearances.
```js
const A=Array.from({length:13},(_,i)=>i+1),B=A.filter(v=>v!==12).concat(24);
const cls=x=>Math.min((x%29+29)%29,29-(x%29+29)%29);
const F=(S,j)=>Math.min(...S.map(v=>cls(v*j)));
for(const S of [A,B]) console.log(Array.from({length:28},(_,i)=>i+1).filter(j=>F(S,j)>=2));
const q=[...new Set(B.map(cls))].sort((a,b)=>a-b);
console.log(q.map(j=>[j,cls(j*j)]));
if(cls(2**7)!==12||cls(12**2)!==1||cls(24*12)!==2)throw Error("phase");
```

The complete residue replay checked 28 unit sites for each bank. The tournament enumeration independently used all 120 permutations both for canonicalization and for checking forward edges in named Hamilton paths. No use of approximate phase or spectral statistics is needed for the obstruction.

The three distinct archive lenses are the rational AP cycle, golden norm denominator ideal, and the previous Euler-clock synthesis; the reviewed nonlocal LRC split supplies the actual active-wall geometry. This note gives an arithmetic explanation of the marked residue and its hidden alias, not a claimed equivalence of the original conjectures.
