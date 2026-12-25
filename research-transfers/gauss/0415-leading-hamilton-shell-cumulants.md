# Transfer 415 — Connected third and fourth cumulants of the degree-two Hamilton observer

Source [Opus S35c4](https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3). The all-run Walsh proof was closed by the two-sort species in Transfer 412; here its first nonconstant shell yields an exact connected-cumulant law, extending the previous uniform-tournament Gaussian approximation.

Let n>=3, N=binom(n,2), and x_e independent fair Rademacher arc signs. Fix a signed incidence matrix B of K_n with opposite unit entries in each edge column. The centered tournament score s=Bx. Put C=B^t B-2I_N: its offdiagonal entries are zero for disjoint edges and +/-1 for incident edges, with zero diagonal. Define the signed line-graph quadratic statistic R=sum_{e<f} C_ef x_e x_f. Then ||s||²=2N+2R.

The degree-two part of mean-normalized Hamilton count H/(n!/2^(n-1)), denoted L, is
  L=-2R/[n(n-1)].
Indeed each two-edge wedge has the Walsh coefficient 2/(n(n-1)) times its path-traversal sign; this sign is -C_ef because one arc enters and the other leaves the shared vertex. All other degree-two monomials vanish. This also identifies the deterministic score observer exactly.

Let D=2(n-2) be the line graph degree, M=ND/2 its number of edges. Then E R=0, Var R=M, and
  Var L=2(n-2)/(n(n-1)).
The cubic moment is determined by signed triangle motifs of the line graph. Independence makes a product of three edge monomials survive iff each physical variable occurs an even number of times. The three factors must be distinct and form a line-graph triangle. Each such triangle is either a three-edge star of K_n (sign product +1), or the three edges of a physical triangle (sign product -1, since each physical edge has opposite incidence at its two endpoints). Hence
  E R^3=6[n binom(n-1,3)-binom(n,3)]
        =n(n-1)(n-2)(n-4),
  E L^3=-8(n-2)(n-4)/(n^2(n-1)^2).
The third cumulant is positive at 3, zero exactly at 4, and negative at every n>=5. The standardized skewness is asymptotic to -2sqrt(2)/sqrt(n), revealing the first asymmetry behind the leading Gaussian limit. The cancellation at four is literal star-versus-triangle balance, not a fitted threshold.

## Fourth cumulant
The surviving products of four line-graph edges consist of a quadrupled edge, two doubled edges, or four distinct edges forming a simple square. Thus
  kappa_4(R)=-2M+24 sum_{squares in line graph} product of C signs.
The signed closed-walk trace obeys tr(C^4)=N(2D²-D)+8 times that square sum, because the repeated walks use doubled edges of unit square weight. As BB^t=nI-J, C has eigenvalues n-2 with multiplicity n-1 and -2 with multiplicity N-n+1. Hence
  kappa_4(R)=-2M+3[(n-1)(n-2)^4+16(N-n+1)-N(2D²-D)],
  kappa_4(L)=16 kappa_4(R)/(n(n-1))^4.
In particular the excess kurtosis is asymptotic to 12/n. This concerns the leading degree-two projection, not the entire Hamilton count distribution at the same correction order; higher Walsh degrees must be included to claim an Edgeworth expansion for H.

Archive lenses: [blue skeleton anatomy](https://github.com/eliottcassidy2000/math/commit/b29aa80095e158509bba0d3ef850005a9810b6ae), [regularity and Schur convexity](https://github.com/eliottcassidy2000/math/commit/2068dcad9dba755ded2c376705971f843aeb5c81), [six-colour basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The named star/triangle motifs explain the signed cancellation; score energy is a genuine observable but not a full extremizer classification. The peer's [closed-walk cluster correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) similarly isolates connected higher-order overlap terms; here the third cumulant appears as the signed triangle of physical edge variables.
