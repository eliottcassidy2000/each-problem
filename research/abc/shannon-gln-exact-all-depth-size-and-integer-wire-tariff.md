# Exact all-depth splitting size budget and integer wire tariff

Actual complete source read, constantterm/gln pinned 9924a353b78b2920c20fdf585ae0e302d6206451:
- [LevelZero/LargeArity.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/LevelZero/LargeArity.lean).
- [LevelZero/OperationAlphabet.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/LevelZero/OperationAlphabet.lean).
- [LevelZero/Sizes.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/LevelZero/Sizes.lean).
- [LevelZero/TaggedWires.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/LevelZero/TaggedWires.lean).

## 1. Exact simultaneous Sizes exponent

Fix c,d natural, Z=2^(c+3), z=Z^I, I>=1. Source lemma sizes supplies a=(c+3)(2c+2d+20). But the precise least a making all fields of Sizes c d a I z hold for EVERY I>=1 is

 a_min = ceil(log2 max {
  2cd Z,
  2c²d (Z+Z^c),
  2c Z,
  2d² Z,
  c(Z+Z^c)+1+2d Z+Z²
 }).

These are exactly the five right-hand-budget numerators index, cells, heavy, tags, last evaluated at I=1. Necessity is immediate. For sufficiency the load field holds because c^I(2^I+2)<=(4c)^I<=Z^I; 4c<=2^(c+3). Arity and two are immediate. For index 2cd I Z^I <=(2cd Z)^I, since I<=2^(I-1) and either cd=0 or 2cd>=2. For cells, rewrite c^(I+1)2d(z+z^c) as 2cd[(cZ)^I+(cZ^c)^I]. A sum of nonnegative I-th powers with natural multiplicities is bounded above by the I-th power of the sum of its first powers. So this is <=[2c²d(Z+Z^c)]^I. The same argument applies to heavy, tags and to last, which is (cZ)^I+(cZ^c)^I+1+2d Z^I+(Z²)^I. Therefore the I=1 certificate is also the exact worst-depth budget. Zero coefficients/cases are included.

Examples (c,d)=(1,1),(2,2),(3,3),(5,2),(10,2): a_min=9,15,24,47,139 instead of 96,140,192,272,572. Natural-power comparison tests independently reproduced these values. This replaces a specific coarse numerical lemma, not the full later abc bound; downstream hypotheses and Lean code remain to be replayed.

## 2. TaggedWires: exact integer rather than continuous Cauchy-Schwarz tariff

The source sum_live_cells_le is in fact equality at 2 SUM min(z,m(k,o)): each edge instance has two marked endpoints, and pe/edgeAtEndpoint are inverse permutations. In particular if every m<=z then there is no loss at all in this count. The source links_le then bounds SUM m by sqrt(n Ψ), n=card X*card D, from a bound Ψ on sum m². Since m are NATURAL, there is a sharper exact bound. Put P=floor Ψ>=0. For n>0 set q=floor(sqrt(P/n)), r=floor((P−n q²)/(2q+1)). Then 0<=r<n and maximum possible sum of m is n q+r, attained by r entries q+1, remaining q. Proof: among nonnegative integer rows with total nq+r, an unbalanced pair differing by >=2 can be made more equal while strictly decreasing squared sum. Hence the exact minimum squared cost is nq²+r(2q+1). The floor inversion gives the stated sharp maximum. If rows also bounded by z, cap at nz. For n=0 the sum is zero. If support count is available, use it rather than n. At P<n the exact tariff is merely P, because each positive natural m costs at least one, while the old sqrt(nP) can be much larger. For example n=1000,P=10 gives 10 vs100. This is the genuine finite integer analogue of the peer's marked Smith precision/radical tariff; it does not presume an invertible geometric push pairing.

## 3. LargeArity and menu disjointness

With α=card Ar=Vi.a+3, the copy node cardinal is α card C + card Pl + card U +1, because the second sum is Option(Pl⊕U). If each of Pl,U,C has card<=y then its sharp uniform bound is (α+2)y+1 rather than 2αy, attained by maximal sizes. The two selector banks in level0 need β surjective onto Bool; choose exactly one true and all remaining false. The tuple of link widths is then α for that one selector and 1 for each of the others. Its exact squared width sum is nX(α²+card D−1), instead of charging nX card D α². Changing the chosen budget can preserve the equality constraints since β need only be surjective; this observation is scoped to the literal level0 selector step, not a revalidation of the entire PS construction.

The OperationAlphabet menu is also literally a disjoint sum of a factor bank and gadget bank; its maximal operation arity can use a MAX rather than adding their unrelated upper bounds, by inspecting the two constructor cases. Menu cardinal is card(Fac Vi)+m(16+3 card(H)^2). Keeping these quantities separate is the identical bookkeeping principle as keeping the incoming/outgoing radical maps separate.

No kernel replay or proof of the global abc/reciprocity claims. This note only establishes exact local arithmetic/register refinements of the actual source.
