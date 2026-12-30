# Transfer 618: from the Hurwitz 42 equality to two-sided unit-deficit completion

Source: kind-pasteur 2026-03-16 S116j4, manifest index 431, pinned https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8. The actual Python and output establish the reciprocal triangle-angle deficit and conjecture/verify the unique (2,3,7) product coincidence in finite ranges. The algebraic equation is correct; the printed ordered hierarchy places 18 above 20 in one summary line, and the right-angle maximum ratio 42/12 is 7/2 rather than exactly 3. For genuine triangle groups the spherical rotation order is 2/|deficit|. Here we extend the ARITHMETIC equation to longer tuples, not the triangle curvature classification.

For sorted integers 2≤a_1≤...≤a_n, P=product a_i, put D=P−ΣP/a_i. The signed reciprocal deficit f=1/(1−Σ 1/a_i) equals P/D. Thus f=P iff D=+1 and f=−P iff D=−1. In either case all denominators are pairwise coprime: a common divisor of two would divide P and every complement P/a_i, hence divide D. Reducing modulo a_i gives the literal CRT contact P/a_i≡−D mod a_i.

For n=3, D=1 implies (a−1)(b−1)(c−1)=a+b+c, and the recursion below proves the unique (2,3,7). D=−1 uniquely gives (2,3,5). Thus the signed unit-deficit geometric pair has products 42 and 30; the latter's oriented spherical group has order 60. The geometric formula for n>3 involves the orbifold Euler characteristic 2−n+Σ1/a_i, so the higher-rank equation is a distinct Egyptian-fraction construction. No claim about higher-dimensional Platonic classification.

## Exact completion and signed twin law

For a proper prefix product P, numerator d=P−Σ_prefix P/a_i, appending a gives (P a,d a−P). Both signs at the final position are achieved exactly by a_+=(P+1)/d and a_−=(P−1)/d (where integral, ≥2, and respecting order). Therefore a common proper prefix for both signs requires d|2. If P is even this forces d=1: prefix pairwise coprime and containing 2 implies d odd. Conversely a positive-unit prefix with at least two factors extends via P±1; both automatically coprime to the prefix and exceed its largest denominator. The two opposite signed final corrections are then literally two apart, not just a numerical analogy to twin primes. Requiring primality turns this into the known primary-pseudoperfect/Giuga reciprocal equations (specifically sum+1/P=1 and sum−1/P=1, respectively); it is an additional constraint, not implied by D=±1. For P=42 both 41 and 43 are prime; for P=47058 both 47057 and 47059 are prime. For P=1806 neither is prime. The unrestricted plus/minus branches are more numerous than the prime-only branches.

## Complete finite census

For a proper prefix of a unit-defect solution, d>0: otherwise its remaining sum of reciprocals forces final D≤−P times remaining other factors ≤−2. With r slots remaining, sorted next denominator a, necessarily a>P/d if r≥2 (the next proper prefix still has positive d). Also d/P=Σ_remaining 1/a_i + D/(P product_remaining). For D=+1, multiply by P a to get da≤rP+1; for D=−1, da<rP, hence da≤rP−1. These bounds are exact integer fences, so the following finite recursion needs no user-chosen denominator cutoff.

```python
from math import gcd, isqrt
def solutions(n, sign):
    out=[]; visits=0
    def walk(P,d,r,last,seq):
        nonlocal visits
        visits += 1
        if r==1:
            if (P+sign)%d == 0:
                a=(P+sign)//d
                if a>=last and gcd(P,a)==1: out.append(seq+[a])
            return
        lo=max(last,P//d+1)
        hi=(r*P+sign)//d
        for a in range(lo,hi+1):
            if gcd(P,a)==1: walk(P*a,d*a-P,r-1,a,seq+[a])
    walk(1,1,n,2,[])
    return visits,out
def prime(n): return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
```

Exact BigInt recursion through n=7 gives:

n | D=+1 | D=−1 | all prime + | all prime − | common ordered prefixes
--|--:|--:|--:|--:|--:
2 | 1 | 0 | 1 | 0 | 0
3 | 1 | 1 | 1 | 1 | 1
4 | 1 | 2 | 1 | 2 | 1
5 | 3 | 3 | 1 | 1 | 1
6 | 8 | 17 | 1 | 2 | 3
7 | 26 | 27 | 1 | 3 | 8

The plus recursion visits 3,6,15,44,1283,3148855 nodes for n=2..7, minus visits 1,3,8,39,1274,3148836. Trial division checks each denominator on the prime-only lists. At rank 7 the unique all-prime positive tuple is (2,3,11,17,101,149,3109), product 52,495,396,602; three negative prime tuples distinct from it are listed below among the full solutions. The all-prime positive rank-six branch (2,3,11,23,31,47059) does not remain all-prime when completed with product+1, even though other rank-seven all-prime solutions exist. This is a genuine branch-switch, and it cautions against a proof of global Fermat-prime finiteness by the failure of a single recursively coprime path.

Full exact solution lists for replay:
```
n=2
+ 2,3
− 

n=3
+ 2,3,7
− 2,3,5

n=4
+ 2,3,7,43
− 2,3,7,41; 2,3,11,13

n=5
+ 2,3,7,43,1807; 2,3,7,47,395; 2,3,11,23,31
− 2,3,7,43,1805; 2,3,7,83,85; 2,3,11,17,59

n=6
+ 2,3,7,43,1807,3263443; 2,3,7,43,1823,193667; 2,3,7,47,395,779731; 2,3,7,47,403,19403; 2,3,7,47,415,8111; 2,3,7,47,583,1223; 2,3,7,55,179,24323; 2,3,11,23,31,47059
− 2,3,7,43,1807,3263441; 2,3,7,43,1811,654133; 2,3,7,43,1819,252701; 2,3,7,43,1825,173471; 2,3,7,43,1871,51985; 2,3,7,43,1901,36139; 2,3,7,43,1945,25271; 2,3,7,43,2053,15011; 2,3,7,43,2167,10841; 2,3,7,43,2501,6499; 2,3,7,43,3041,4447; 2,3,7,43,3611,3613; 2,3,7,47,395,779729; 2,3,7,47,481,2203; 2,3,7,53,271,799; 2,3,7,71,103,61429; 2,3,11,23,31,47057

n=7
+ 2,3,7,43,1807,3263443,10650056950807; 2,3,7,43,1807,3263447,2130014000915; 2,3,7,43,1807,3263591,71480133827; 2,3,7,43,1807,3264187,14298637519; 2,3,7,43,1823,193667,637617223447; 2,3,7,43,3263,4051,2558951; 2,3,7,43,3559,3667,33816127; 2,3,7,47,395,779731,607979652631; 2,3,7,47,395,779831,6020372531; 2,3,7,47,403,19403,15435513367; 2,3,7,47,415,8111,6644612311; 2,3,7,47,583,1223,1407479767; 2,3,7,55,179,24323,10057317271; 2,3,7,67,187,283,334651; 2,3,11,17,101,149,3109; 2,3,11,23,31,47059,2214502423; 2,3,11,23,31,47063,442938131; 2,3,11,23,31,47095,59897203; 2,3,11,23,31,47131,30382063; 2,3,11,23,31,47243,12017087; 2,3,11,23,31,47423,6114059; 2,3,11,23,31,49759,866923; 2,3,11,23,31,60563,211031; 2,3,11,25,29,1097,2753; 2,3,11,31,35,67,369067; 2,3,13,25,29,67,2981
− 2,3,7,43,1807,3263443,10650056950805; 2,3,7,43,1807,6526883,6526885; 2,3,7,43,1823,193667,637617223445; 2,3,7,43,1907,34165,17766223; 2,3,7,43,1907,43115,163073; 2,3,7,43,2159,11047,98567401; 2,3,7,43,2533,7807,32435; 2,3,7,43,3307,3979,642279641; 2,3,7,47,395,779731,607979652629; 2,3,7,47,395,779819,6832003021; 2,3,7,47,395,788491,70175789; 2,3,7,47,395,1559459,1559461; 2,3,7,47,401,25535,1837531099; 2,3,7,47,403,19403,15435513365; 2,3,7,47,415,8111,6644612309; 2,3,7,47,449,3299,379591; 2,3,7,47,583,1223,1407479765; 2,3,7,55,179,24323,10057317269; 2,3,7,59,163,1381,775807; 2,3,7,71,103,61441,319853515; 2,3,7,71,103,61477,79005919; 2,3,7,71,103,61559,29133437; 2,3,7,71,103,61955,7238201; 2,3,7,71,103,62857,2704339; 2,3,7,71,103,67213,713863; 2,3,11,23,31,47059,2214502421; 2,3,11,23,31,94115,94117

```

Three supporting archive lenses: first 42 and icosahedral geometry in the archived source; separate Lucas/Mersenne return clocks https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac; literal determinant gaps versus residues https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151. A parallel to Hadamard's two-sided clock-contact law (Slack group 1798620696.458509): a common prefix imposes both local complement residues, but the actual prime test is a stronger joint constraint. This is an all-denominator classification only through rank seven, not a proof of infinitely many twin primes, finite Fermat primes, or Pollock.
