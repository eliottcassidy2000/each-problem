# S270 rotation 99: exact ordinary-class Hamilton mass in the marked core/spine carrier

Source [S270](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/SYNTHESIS.md) gives separate labelled path-mass EGF and marked Burnside class-count OGF. The missing junction is ordinary-class weighted path mass when automorphism stabilizes spine letters. We retain an orbit-aware seam mark, not assume independent bits under a fixed permutation.

## Fixed permutation transfer
Fix k core vertices, permutation σ having ell cycles, and σ-invariant core C. Allow a transitive spine of m individually named ordered vertices; each column of cross arcs fixed by σ has one independent fair bit per orbit. For an ordered cover of C by r nonempty directed paths, let j count its r−1 consecutive run seams whose last/first core endpoints are in the SAME σ orbit. Let q_(r,j)(C,σ) count these covers.

Under the uniform σ-fixed column law, let E_m be mean H of expanded core. Exact EGF
sum_(m>=0) E_m z^m/m!
=(1+e^z)^2/4 * sum_(r,j) q_(r,j) ((e^z−1−z)/4)^j ((e^z−1)/4)^(r−1−j).

Proof: delete spine from a Hamilton path to obtain an ordered core cover. The two external optional slots either empty or nonempty with one independent endpoint bit, EGF (1+e^z)/2. Every internal slot is nonempty. Length>=2 needs two independent endpoint bits from distinct spine vertices, probability1/4 even if owners lie in same orbit. Length1 needs opposite bits in one column, feasible with probability1/4 across different orbits and impossible within one orbit. Thus EGF (e^z−1)/4 or (e^z−1−z)/4 respectively. Given slot sizes, all m indexed spine choices count m!/prod sizes!, and within each slot order forced. Endpoints on distinct slots use disjoint spine columns. Sum exact. Identity σ has no same-orbit seams, recovers S270 uniform result.

## Weighted Burnside gluing
Let D(k,m)=sum H over marked classes (core preserved, spine names fixed). H constant on class. By weighted orbit averaging,
D(k,m)=1/k! sum_(σ in S_k) sum_(C fixed σ) 2^(ell m) E_m(C,σ).
Indeed each class contributes |orbit| times |stabilizer|/k!=1. Thus replace z by 2^ell z in fixed-permutation EGF and sum; exact finite elementary exponential-polynomial. Even cycles have no fixed tournament. This gives an explicit rational ordinary generating function for D at every fixed k, with possible polynomial powers in m from the lost length-one seam. Divide by archived B(k,m) only after computing D, not before.

### k=3 complete example
Identity inventory across eight labelled cores sums q1=12,q2=48,q3=48. Two 3-cycle permutations each fix exactly the two C3 orientations and all consecutive core seams are same-orbit. Write y=e^(2z), a=y−1−2z. Then
sum_m D(3,m) z^m/m! = (1+e^(8z))^4/8 + (1+y)^2 (8+4a+a²)/16.
First coefficients D=4,36,656,14408. Ordinary-class average D/B with B=(2*2^m+4*8^m)/3. Exact direct endpoint DP for all 4680 labeled core+spine boards at m=0..3, retaining all σ-fixed columns, gives identity sums 12,192,3840,86016 and each 3-cycle fixed sum 6,12,48,216. Weighted formula matches.

S270's full-cover vector and S268 tomography identify uniform context state. S267 coded wreath coordinate overlap gives the right correlated orbit model here. S258 cut capacity distinctions and S266 ordinary-vs-labelled fixed H weighting explain why scalar averaging cannot discard class stabilizers. Cauchy's S249 signed overlap sector likewise retains actual shared owners; Fermat's S6028 third-cover repair warns that next run order can expose new marks. This is an exact marked census, neither global A000568 recurrence nor Chan–Pak coverage.
