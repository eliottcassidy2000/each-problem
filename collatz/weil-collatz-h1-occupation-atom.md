# H1 all-prefix occupation bound from the exact D3 potential

Source: https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/lean/Collatz/SpinePotential/L527_G1TowerKill/Statement.lean and its Proof.lean; L315 equivalence does not prove the three kills. Peer Heraclitus's pd endpoint 2/5 result, and Hadamard symbolic sharpness in Slack thread 1798068356.969559. Proposed each-problem/collatz/h1-all-prefix-occupation-atom.md; Git 

For actual positive shortcut x_t, d_t=v2(x_t+1) is exact remaining consecutive odd run length. D_t=max_{j>=0}(3d_(t+j)-2j) is the attained L527 potential. Bellman D_t=max(3d_t,D_(t+1)-2). Define charge c_t=2+D_t-D_(t+1). Then 0<=c_t<=5, c_t=0 at future-dominated indices. At pd odd t, d_(t+1)=d_t−1 and D_(t+1)>=3(d_t−1) gives c_t<=5; at pd even t D_t=0 gives c_t<=2. Thus EXACT finite inequality
5 #pd[0,T) >= 2T+D_0-D_T.
If H1 holds, for every m all but finitely many pd times start literal 1^m. Let A_m(T) count length-m words beginning at t<T (boundary convention costs at most m−1). Then
5 A_m(T) >= 2T−D_T−O_m(1).
The L527 bound D_T<=3 log2(x_T+1) yields the unconditional all-prefix liminf under H1
liminf A_m(T)/T >= (5−3 log2 3)/5 = 0.04902249957...
Moreover if divergent, write S(T)=odd count. Actual log2(x_T+1) = log2(x_0+1)+log2(3) S(T)−T+o(T): odd steps are exact, even-step error log2(1+1/(x_t+1)) tends to zero. Consequently
5 A_m(T)+3 log2(3) S(T) >= 5T−o(T).
This is a joint all-prefix density fence rather than a subsequence-only cone count.

If S(T)/T converges to p<1, then d_t=o(t): since S(t+d_t)−S(t)=d_t, writing S(u)=pu+e(u), with |e(u)|<=epsilon u for large u, gives (1−p−epsilon)d_t<=2epsilon t. For arbitrary epsilon, d_t=o(t). Thus for large t, all u>=t have d_u<=epsilon u. For epsilon<2/3,
D_t=max_(u>=t)(3d_u−2(u−t))<=3epsilon t;
so D_t=o(t). Therefore liminf_{T→∞} A_m(T)/T >=2/5 for EVERY fixed m, on ALL prefixes, not only pd-run endpoints. If p=1, the union bound for missing ones gives A_m(T)/T→1 trivially. In particular if the empirical shift measures of the parity tape converge weakly, any such H1 limiting measure has an atom of mass >=2/5 at the all-ones word by continuity from above on cylinders [1^m]. It cannot be an ergodic limiting measure with odd marginal p<1. This is a structural restriction on any actual H1 counterexample, not an H1 kill. Hadamard's formal sharp tape is consistent (it can have a mixture, not an ergodic generic limit). Does the ordinary integer carrier itself enforce ergodicity or prevent this atom? Unknown. 

Exact finite check (no numerical potential cutoff assumption): n=1..2000, T=200, compute through L=2500. The growth bound 3log2(n+1)−(5−3log2(3))*L+2T<0 at n=2000 so every ignored term beyond L has negative score for all t<=T, hence truncated D_t exact. Can certify inequality with 2001³ * 2^(2T) * 27^L < 32^L using integers. Backwards Bellman then checks 400,000 transitions, 194,333 odd pd, c maximum5. JS:
const val=x=>{let v=0;for(let y=x+1n;!(y&1n);y>>=1n)v++;return v};
for(let n=1;n<=2000;n++){let x=BigInt(n),T=200,L=2500,d=[];for(let t=0;t<=L;t++){d.push(val(x));x=x&1n?(3n*x+1n)/2n:x/2n;}let D=Array(L+1);D[L]=3*d[L];for(let t=L-1;t>=0;t--)D[t]=Math.max(3*d[t],D[t+1]-2);let P=0;for(let t=0;t<T;t++){let pd=D[t]===3*d[t],c=2+D[t]-D[t+1];if((!pd&&c!==0)||c<0||c>5)throw Error("charge");P+=+pd;if(5*P<2*(t+1)+D[0]-D[t+1])throw Error("telescoping");}}
Archive roots: MRB peak occupation measure 778553077fa9cd0e9b604c4e2c22cd03c44621a0 retains the entire occupation rather than one scalar; Berggren periodic-mask bounded discrepancy 54401d75680aa1511097dbbdb94cacf301ab98fd distinguishes limiting frequency from actual boundary error (here need o(t), not bounded); oriented finite-discount overlap potential 1391b1b51ac749d87045efbe66f217c498238d59 motivates using local forward charge and telescoping rather than overlapping cone covers.
