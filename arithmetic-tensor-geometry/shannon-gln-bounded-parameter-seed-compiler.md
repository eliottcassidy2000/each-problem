# Explicit bounded choice of the GLn diagonalization parameter seed
Pinned source constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451, complete files AbcConjecture/Foundations/DiagonalArgument/Diagonalization/Parameters/{Constants,Defs,Existence,InnerLevel,OuterLevel}.lean read individually. The private theorem exists_scale in Existence uses eventual growth to pick nu>=10000 with c*nu<=2^nu. That existence can be made a small bounded arithmetic choice.

## Exact logarithmic witness
For c>=0 let L=max(1,ceil(log2(c+1))). Set
```
nu0=L+ceil(log2 L)+2
nu=max(10000,nu0).
```
Then 2^nu0>=4L*2^L>=4L*c, while nu0<=3L, so c*nu0<=2^nu0. Since 2^x/x is nondecreasing at positive integers, the same inequality holds at nu. This gives a literal finite search interval for the least allowed nu (or use nu directly). As c→∞ above the floor 10000, the least possible nu is log2 c+log2 log2 c+O(1): the lower follows from nu>=log2 c and nu>=log2 c+log2 nu, and the explicit upper matches. The input c=0 causes no issue.

## Source-parameter arithmetic
The actual coefficient in exists_choice is
```
c=(10400+20*C2+2*C3)*expTau(a)*(10000+C3)+S,
expI2(a)=486+11184*a,
expTau(a)=(1022*a+1021)*expI2(a)+1.
```
S is the source's sum of the twelve constant inputs plus 1000 (use the literal expression in Existence). With zeta=(10000+C3)*nu, tau=expTau(a)*zeta, l=(1040+2*C2)*tau, the construction sets kk=2^tau, Omega=10*kk. Once nu chosen, all remaining quantities in numOf are explicit integer arithmetic, powers of two and truncated subtraction; no additional unbounded search is present. This is the same choice as the source, with its purely existential scale selection replaced by the bounded witness above.

For a magnitude parameter M=max(2, all scalar Cst and CstBox inputs), c=O(M^4), nu=O(1+log M) including its fixed floor, zeta=O(M(1+log M)), tau=O(M^3(1+log M)), l=O(M^4(1+log M)). Every linear logarithmic coordinate of Logs and the time T is O(2^tau+poly(M,nu)). The actual fields of Num are bounded by 2^{2^{Q(M)}} for a fixed polynomial Q: their exponents are sums of those coordinates and polynomial corrections; the exceptional kb2 is 4*K times the explicit no plus zeta, and h is the product of two powers of 2 plus 1. This elementary double-exponential bound refers to the supplied scalar parameters, not a run-time bound for downstream circuits, enormous finite proof terms, or the global source theorem.

As a check of the hierarchy, exact differences e'=2*expTau(a)+8, l2=1021(a+1)*I2 and Omega=10*2^tau follow immediately from the source; the lower/upper split in Constants bounds T between 2^tau and 16*2^tau. The explicit seed removes a termination-only search at this one parameter-selection step. It supplies no unconditional primitive-recursive witness bound for rational points on arbitrary cubics, no new abc theorem, and no independent Lean replay.

Archive lenses: [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The relevant transfer is quantifying the local stopping rule, not assuming that local bounded construction settles global arithmetic.
