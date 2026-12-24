# S279 — exact leading ground-shift rank after arbitrary initial resummation

Source [S279 ground-state moment proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/cross/PROOF.md). This extends its first degree-four failure at 70 to an all-depth asymptotic rank law, not a claim about approximate rounding or exact A000568 complexity.

For a fixed odd L>=3, pay all pairs involving a cycle length below L exactly. The positive residual defects are d(a,b)=min(a,b)-gcd(a,b). Extract the minimum positive defect in each sector. Let R_L(n) be the largest possible number of strictly positive residual defects AFTER this subtraction in an odd partition of n.

**Theorem.** R_L(n)=c_L n^2-O_L(n), with an all-n upper bound c_L n^2. The rational coefficient c_L is obtained by a finite weighted clique search:
1. Let delta be the smallest possible positive defect among odd lengths >=L. It is the minimum of a-d over odd a in [L,3(L-1)/2] and proper positive divisors d of a, including candidate L-1 even if the range is empty. A pair attaining a-d exists: write a=dk and choose b=d(k+2); gcd(k,k+2)=1 since k odd. The search bound follows from d<=a/3 and the candidate (L,L+2).
2. Make an edge between distinct odd a,b>=L exactly when min(a,b)-gcd(a,b)>delta.
3. Choose any edge (a,b), let c0=1/(4ab), and discard lengths a'>1/(2c0 L). This cutoff is rigorous, not an empirical maximum. Enumerate cliques C of the remaining graph with size s>=2. For A=sum_{a in C} a and B=sum_{a in C} a^2, retain only cliques whose largest a is strictly less than A/(s-1). Then
       c_L=max_C (s-1)/(2(A^2-(s-1) B)).

**Proof.** For any sector the actual positive ground shift is >=delta. Thus each surviving edge is an edge of the graph in step 2. Relax multiplicities to nonnegative reals under sum a x_a<=n. Set P=sum_edges x_a x_b. On a finite length menu, take a maximizer of smallest support, using a menu at least as large as all original lengths and the selected edge. If two nonadjacent types occur, hold their combined cost a x_a+b x_b fixed. P is affine in the split because no edge joins them and there are no loops. One endpoint gives at least as large P and removes a type, contradiction. Hence the support is a clique. Total cost is n since P>0. The Lagrange equations on it are T-x_a=lambda a where T=sum x_a; Euler gives lambda=2P/n. The selected edge by itself gives P>=c0 n^2. Since T<=n/L and x_a>0, each used a<T/lambda<=1/(2c0 L). This proves the finite cutoff even if the original menu is arbitrarily large. On a clique the stationarity calculation in the preceding S278 note gives x_a=n(A/(s-1)-a)/D, D=A^2/(s-1)-B, and P=n^2/(2D). Every retained clique has positive candidate multiplicities and attains exactly that value as a feasible relaxed chart. Taking the maximum is therefore exact.

Conversely choose an optimizing clique and reserve a bounded total length for a pair realizing delta. Scale the optimizing real multiplicities to the remaining budget, round down, and fill the leftover length with singletons. The actual ground shift is now delta (adding other edges cannot lower the global minimum). All cross-clique edges survive and their count is c_L n^2-O_L(n); sentinel interactions can only increase it. This proves the result. No assumption about a pair being coprime except in the explicit sentinel construction.

Exact rational examples (L, delta, clique, c_L):
- 3, 2, (5,7,9), 1/131;
- 5, 4, (7,9,11,13), 3/680;
- 7, 6, (9,11,13), 1/347;
- 9, 6, (9,11,13), 1/347;
- 11, 10, (13,15,17,19,21), 2/1285;
- 13, 10, (13,15,17,19,21), 2/1285.

In particular paying lengths through 7 gives exactly the SAME leading ground-rank coefficient as paying through 5; paying through 11 has the same coefficient as paying through 9. The arithmetic minimum, not a simple count of residual edges, explains the plateaus. For L=13 the sentinel is (15,25); its defect10 lies below the 12 of the 13-shore. A degree-k ground moment LP can be made rationally exact for every stratum when k>=R_L(n), whereas for any sector with R>k all its active-count atoms are positive and the parity perturbation from S279 yields strict ambiguity. Hence the first order of failure is sqrt(k/c_L)+O_L(1) as k grows. The coefficient is for exactness in that moment relaxation, not the integer-error threshold.

Reproducibility: the six exact searches enumerated the following finite menus and clique counts. The coefficient comparisons were done by integer cross multiplication, not floating ranking.
```json
[{"L":3,"delta":2,"sentinel":[3,5],"bound":23,"cl":[5,7,9],"num":2,"den":262,"best":0.007633587786259542,"calls":577},{"L":5,"delta":4,"sentinel":[5,7],"bound":25,"cl":[7,9,11,13],"num":3,"den":680,"best":0.004411764705882351,"calls":769},{"L":7,"delta":6,"sentinel":[7,9],"bound":28,"cl":[9,11,13],"num":2,"den":694,"best":0.002881844380403458,"calls":577},{"L":9,"delta":6,"sentinel":[9,15],"bound":31,"cl":[9,11,13],"num":2,"den":694,"best":0.002881844380403458,"calls":2304},{"L":11,"delta":10,"sentinel":[11,13],"bound":35,"cl":[13,15,17,19,21],"num":4,"den":2570,"best":0.0015564202334630351,"calls":2561},{"L":13,"delta":10,"sentinel":[15,25],"bound":39,"cl":[13,15,17,19,21],"num":4,"den":2570,"best":0.0015564202334630351,"calls":7680}]
```

Older roots: the divisor-board F=U+S staircase, S278 Brownian min kernel, and the Zeckendorf carry-wall idea that an exact sentinel precedes the weighted boundary. Compare the fresh Moore opposition clique-partition work: both local edge permissions and their physical incidence must survive before optimizing the scalar, although this relaxation admits an exact clique-support argument and the Moore gluing does not.
