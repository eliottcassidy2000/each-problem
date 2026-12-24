# S31al — physical coverage probabilities are not generally Fourier moments

[Archived angle](https://github.com/eliottcassidy2000/math/blob/0f36830bec1eab79d4ca20e49fa9cc50b06b8806/agents/broadcast/MSG-1362-from-kind-pasteur-2026-06-27-kps-s31al-two-new-k8-node-an.md) proposes the Toeplitz matrix T_ab=q_|a−b| for the seven-sector missing-count distribution and calls it PSD. It also reports a bounded AP maximum of its least eigenvalue. The first premise fails almost everywhere on the finite physical library; the second holds for a more decisive reason.

Use the same exact rational cells as [S31ak](https://github.com/eliottcassidy2000/each-problem/commit/fc91bed1456340440729e6dff7d7d62bad48dd86). E={0}+7 of 1..20, D=1629547920, integer masses Q_j=D Pr(N=j). Let T_ab=Q_|a−b|/D, a,b=0..6.

## Exact classification

Among 77,520 rows, 77,516 have some Q_j>Q_0, so the named 2×2 principal minor on indices (0,j) is negative. The four survivors are precisely E=d{0,1,…,7} or E=d{0,2,3,…,8}, d=1,2. Dilation preserves the entire distribution by Haar invariance. The latter two fail the leading 3×3 determinant, equal to −2562642759304260833181696 before division by D³. For AP all seven leading determinants of the integer matrix are positive (data below). Hence **only the two AP rows have a PSD matrix**, in fact positive definite. Their least eigenvalue exceeds 0.042304, certified by exact Sylvester on 10⁶D(T−0.042304I); the rational test vector (224,−508,438,0,−438,508,−224) bounds it above 0.042305. All other rows have negative eigenvalue. This both corrects and strengthens the archived bounded spectral maximizer. The maximum of Q0 itself is also attained only by those AP dilates in the same sweep (533205816/D, next 445908606/D).

The span-20 result is not an all-span proof. In particular the moment-cone route cannot use generic Szegő theory to compare these arbitrary NOT positive definite sequences.

## Correct Fourier construction

For every physical distribution define M_ab=E exp(2π i (a−b)N/7). This IS positive semidefinite: M=Σ_j q_j u_j u_j*, u_j=(exp(2π i aj/7))_{a=0}^6. The orthogonal u_j/√7 diagonalize it, with eigenvalues exactly 7q_j. The diagonal is 1, not q0; a named Fourier eigenvector, not the mean eigenvalue, reads q0. Rank is exactly the number of positive masses. Even the zero-mass S31ak exception is a valid semidefinite moment matrix in this representation. The correct moment matrix thus repackages the full distribution faithfully but gives no a priori q0 bound. This is the spectral analogue of keeping the actual named sector instead of mixing all marginals.

## Exact replay

Use S31ak integer phase integral, then the following operations for each Q:
```
if any(Q[j]>Q[0] for j in 1..6): reject
else:
    record E, Q
    compute leading determinants of [Q[abs(i-j)]]
    # fraction-free Bareiss elimination, exact division
```
For the two distinct survivors the complete data:
```json
[{"mask":127,"Q":[533205816,397964424,277134000,172931616,131915784,83140200,33256080],"leadingDeterminants":["533205816","125932759446574080","29531875836398067956888064","6885412353314312010193459727364096","1579440788543547531675962554644676015718400","359022081726062956101953596684435505470582642704384","81092021875086797303356367842843861714237885800741259444224"]},{"mask":254,"Q":[445908606,432606174,339489150,188451120,119167620,74826180,29099070],"leadingDeterminants":["445908606","11686383121944960","-2562642759304260833181696","203736636306253544236076960930304","44510415789575266693327670680136416197600","4552534612656132353566570868602634058937323468096","362449261402669844234000306254739463926710499075590667136"]}]
```
For shifted AP integer matrix 10^6 Q_|a−b|−42304 D δ_ab, leading determinants:
```json
["464269420792320","57170412313184518336570982400","5138658412297622033091197195790128775168000","441801821419095463196657961873636582077875793701109760000","34968180944947214255375203072866251041947263945478705312802485043200000","1347477203529474368831803654643017094100046977628416511752338250817923893428224000000","32002420485800270470935960886374452755467115362948210886938060652297853743585751130439680000000"]
```
Upper bound of the AP eigenvalue follows by integer Rayleigh comparison, not a floating eigenvalue solver: weights w_k=Σ_i v_i v_(i+k), doubled for k>0, are [1000168,-1345184,8760,890016,-908576,455168,-100352]. Check Σ w_k Q_k/(Dw_0)<42305/10⁶.

The Toeplitz failure is separate from the archived random-current lead: neither introduces a genuine monotone coupling on the physical speed lattice. The named variance counterexample and the all-order AP phase law constrain that remaining route.
