# S18c transfer: complete full-tiling deletion-interlacing classification

The [S18c historical source](https://github.com/eliottcassidy2000/math/commit/0481e8ca7bc8f44f3e8899a18d441435ab1ee21d) studies mechanisms of cycle packing and self-converse structure. This pass closes the separate interlacing question raised at S17/S18, using the [full-tiling transfer-root formula](https://github.com/eliottcassidy2000/each-problem/commit/c0745fb92c8d35b636ce8e0309128acca1f71f10), [three-site margin](https://github.com/eliottcassidy2000/each-problem/commit/89375f133344e7f3234f8ec0d68ba2fcc439d61e), [finite-exceptions theorem](https://github.com/eliottcassidy2000/each-problem/commit/3e974a0b89b68cb25216d4249fa5b638e4bb3483), and Euler's [explicit shorter-gap cutoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798469520528559). The following sharpens that cutoff and supplies an exact rational certificate for **every** remaining pair. It does not decide self-converse maximization or arbitrary-tournament interlacing.

## Theorem (complete; finite part computer-assisted)

For integer a,b≥0, let P_n be the uncolored odd-interval packing polynomial of the n-site full-tiling tournament. The deletion polynomial P_a P_b interlaces P_(a+b+1) (ordinary weak interlacing) **if and only if**

min(a,b)≤2, or {a,b} is one of {3,5}, {4,7}, {5,9}.

The first three physical sites at either end always strictly interlace where degrees are positive. Of the interior exceptions, {3,5} is weak and the other two are strict. Thus from n≥16 only the three-site endpoint margin survives. The three exceptional deletion orders are exactly 9,12,15.

## 1. Uniform cutoff a≥20

Take 20≤a≤b, n=a+b+1, α=a/n≤1/2. Use Euler's phase-test scheme with a slightly tighter choice. If α≤.4 choose the first integer k with α(k+1/2)≥.55; otherwise choose k=1. Then

.55 ≤ α(k+1/2) ≤ 11/12.

Indeed for k=1 the upper bound is immediate; if k≥2, minimality gives α(k−1/2)<.55 and hence α(k+1/2)<.55·(k+1/2)/(k−1/2)≤11/12. Set θ=π(k+.48)/n.

The three ideal root clock positions at this test have the following margins:
* parent nθ/π=k+.48 (distance .02 to the next half-integer);
* A=aθ/π∈[.54,11/12];
* B=bθ/π=k+.48−A−θ/π ∈[k−.4825,k−.06], since θ/π ≤11/(12a)≤11/240.

Hence the ideal half-integer counts are k parent roots, one left root, and k right roots, with smallest distance to a half-integer at least .0175. We prove that all three actual counts equal these ideal counts.

In the three-pole notation of the preceding proofs, R²=t²+t−1, q=t/R<1, ζ=R exp(iθ), A_res=(ζ+1)/(3ζ+1), φ=arg A_res<0, e=(t−1) sqrt((3t+5)/(3t−1))/(2(t+1)). For m≥3 the normalized sign of P_m is
cos(mθ+φ)+e(−q)^m.

For θ≤π·11/240<π/10 we have t<11/10, since cos²(π/10)>.9 while cos² at t=11/10 is 441/524<.85; the angle strictly increases with t. The identity sin²θ=(t−1)(3t+5)/(4R²) gives t−1≤.655 θ². Also e≤(t−1)/2≤.3275 θ², and
|φ|≤tan|φ|=2R sinθ/(3R²+4 Re ζ+1)≤sinθ/sqrt(15)≤θ/sqrt(15).
Using π<22/7, sqrt(15)>3.8 and arcsin e≤1.01e for e≤.007, we have

(|φ|+arcsin e)/π ≤ (11/240)/sqrt(15) + 1.01·.3275·π(11/240)² < .015.

This bound holds throughout [0,θ_test]. At each actual root the signed phase strip gives |mθ/π−(j−1/2)|<.015, where j indexes from zero. Conversely each earlier half-integer whose ±.015 brackets lie before the test supplies a root by opposite signs, one in its designated strip. The ideal margins ≥.0175 therefore certify the exact counts for each m∈{a,b,n}. The child is ahead by one. Iterated endpoint interlacing puts the parent's first root strictly ahead of both child factors; hence the count cannot be ahead if there is interlacing. This excludes every a≥20, with no aspect-ratio split.

## 2. Uniform cutoff b≥18(a+1)

For every a≥3 (including all short a), set s=a+1 and use the closed angular window

I=[3π/(4s),7π/(8s)].

On it θ≤7π/32 and t<3/2: cos²θ≥(1−θ²/2)²>25/44=cos²θ at t=3/2 (use π²<10). The function e(t) is increasing: the logarithmic derivative of e² is
4/(t²−1)−18/[(3t+5)(3t−1)]>0. Thus e<e(3/2)=sqrt(19/7)/10<1/6. Moreover |φ|<θ/3, and in fact |φ|<π/12 from tan|φ|≤1/sqrt(15).

For odd a≥3, on I the phase ψ_a=aθ+φ satisfies π/2<ψ_a<π: its lower bound is (a−1/3)3π/(4(a+1))≥π/2, with strict inequality from |φ|<θ/3. The real-pole correction has negative sign, so P_a<0. For even a≥4, its phase is ≥11π/20, while θ≤7π/40 implies t<5/4 (use cosθ≥1−θ²/2 and compare to cosine at t=5/4). Consequently e<e(5/4)<.1 and the negative cosine is at most −sin(π/20)<−.15; again P_a<0. At all angles below the upper endpoint the phase is <π; the phase-strip root theorem then says exactly one root of P_a precedes every point of I.

If b≥18s, the phase change of P_b between the window endpoints is at least bπ/(8s)−π/12>2π. It must hit two consecutive integer multiples of π strictly within I, hence at least one P_b root falls there. At such a root, the sign formula for the parent P_(b+s) is

−sinψ_b sin(sθ)+e(−q)^b[ (−q)^s−cos(sθ)].

The first magnitude is >sqrt(35/36) sin(π/8)>1/3, whereas the second is ≤2e<1/3. So the sign is (−1)^j at the j-th root of P_b; it is the (j+1)-st child root because exactly one P_a root precedes it. Interlacing would require the opposite sign, since the parent precedes both factors' first roots. This excludes all b≥18(a+1).

## 3. Exact finite certificate

The remaining bank is 3≤a≤19, a≤b<18(a+1), exactly 3485 pairs. There are precisely three positive cases, as verified algebraically in [the preceding finite-exception note](https://github.com/eliottcassidy2000/each-problem/commit/3e974a0b89b68cb25216d4249fa5b638e4bb3483#exact-examples-and-numerical-direction).

Every other pair has an archived exact witness in
[short-gap rational certificate TSV](https://github.com/eliottcassidy2000/each-problem/blob/c0341267ce0f27a531f23654b959c7ea6ee62a56/tournament-triangle-packing/full-tiling-interlacing-short-gap-certificates.tsv).
There are 3482 distinct rows, each (a,b,N,D,p,c), with N,D positive integers. The test is at x=−N/D and counts p parent roots and c child roots above x. Since all roots are real and negative, those counts are computed exactly by the number of sign variations of the coefficient list of D^deg P((z−N)/D). Indeed after removing any zeros at the origin, Descartes' rule is exact for a real-rooted polynomial: the positive and negative sign-variation bounds together cannot exceed the degree, while their lower bounds are the positive and negative root counts summing to the degree. The witnesses avoid all three polynomials' roots. A valid interlacing with parent first has p−c∈{0,1}; every row violates this. Candidate thresholds were found by sampling the three-pole phase numerically, but **only the integer sign-variation certificate is used to reject a pair**. No numerical root judgment is required for the theorem.

Reproduce the exact finite proof with the following Python checker beside the TSV:
```python
import csv
B=set((a,b) for a in range(3,20) for b in range(a,18*(a+1)))
E={(3,5),(4,7),(5,9)}
P=[[1],[1],[1]]
for n in range(3,380):
    p=P[n-1][:]
    for k in range(3,n+1,2):
        for j,u in enumerate(P[n-k]):
            while len(p)<=j+1: p.append(0)
            p[j+1]+=u
    P.append(p)
def count(m,N,D):
    p=P[m]
    Q=[p[-1]]; powD=1
    for coefficient in reversed(p[:-1]):
        R=[0]*(len(Q)+1)
        for i,v in enumerate(Q):
            R[i]-=N*v
            R[i+1]+=v
        powD*=D
        R[0]+=coefficient*powD
        Q=R
    assert Q[0]!=0
    s=[1 if v>0 else -1 for v in Q if v]
    return sum(x!=y for x,y in zip(s,s[1:]))
seen=set()
with open("full-tiling-interlacing-short-gap-certificates.tsv") as f:
    for row in csv.reader(f,delimiter="\t"):
        if row[0]=="a": continue
        a,b,N,D,p,c=map(int,row)
        assert (a,b) in B-E and (a,b) not in seen and N>0 and D>0
        seen.add((a,b))
        assert count(a+b+1,N,D)==p
        assert count(a,N,D)+count(b,N,D)==c
        assert p-c not in (0,1)
assert seen==B-E
print(len(seen),"exact exclusions")
```

All rows generated and verified by independent integer coefficient shifts in the producing run. The TSV is the portable exact certificate. The checker does not rely on any floating-point calculation, arbitrary precision root solver, or subjective tolerances.

## Three archive lenses

- [S616b gap/coimage certificate](https://github.com/eliottcassidy2000/math/commit/3ce7367831b6b03f4520e9b5be9814f9ca40b1b4) distinguishes a genuine excluded state from raw scalar matching. Each rejection here is an exact signed root-count violation, not a plotted shape.
- [S173 elementary diameter floor](https://github.com/eliottcassidy2000/math/commit/c442c6f36f23460704ce74191f93c5230b4554fe): a short explicit inequality can replace an unbounded census; the angular error reduces the case split to a<20.
- [S336 lacunary nest](https://github.com/eliottcassidy2000/math/commit/37de934ddbfb217deacf7ba46265c19fb4255bcd) uses a certified interval surviving a scale gap; our fixed angular window rules out b≥18(a+1) with an actual sign witness.

Credit Euler's endpoint and uniform-cutoff insights, the prior phase root-count proof, and the exact certificate arithmetic. This closes precisely the full-tiling single-deletion interlacing classification; no general tournament real-rootedness, self-converse Hamilton maximization or Chan–Pak result follows.
