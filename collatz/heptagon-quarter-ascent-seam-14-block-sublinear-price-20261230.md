# A quarter of ascent seams can be charged at sublinear height power

This is a marked inverse-history theorem for the seven-phase/ternary construction. It extends the [monotone forest and three-edge cooldown](https://github.com/eliottcassidy2000/each-problem/commit/f91994ae536f2ecb2161f7dd1fc568c6251ad68d) and complements [Euler's sparse seam at 63/64](https://github.com/eliottcassidy2000/each-problem/commit/6890692f916a090b438317f8a642443ef68c95fc). We need not separate the k=1 edges, nor restrict their runs or locations.

Let y be an odd unit modulo 3. An inverse word has positive exponents k_1,...,k_n on legal odd inverse edges x_i=(2^{k_i}x_{i-1}-1)/3, x_0=y. Keep all x_i units modulo 3 for the continuing forest. Set K=sum k_i, G=3^n/2^K, A=# {i:k_i=1}. The heptagonal winding is 7n-4K. The condition A<=n/4 implies K>=7n/4 automatically, even though intermediate windings can cross either way.

**Theorem.** For every y, including actual positive integer targets, the sum of G over all such inverse words (all lengths, A<=n/4) is <553. At s=4095/4096, the corresponding sum of G^s decays geometrically by block length with a uniform bound 1.5*(243/250)^floor(n/14). Hence on all injective physical histories of this kind, sum (y/x_n)^s is finite, without any lower-height cutoff. For the actual escaping price p=1/d, the unweighted linear bound is sum p(x_n) <553 p(y). These count arbitrary clusters of ascent seams, not just isolated ones. At the linear bound, if the final edge may land on a dead trit (3|x_n), the entire sum including these leaves is <1383 p(y).

## Cyclic inverse pressure

Let eta=23/50, and let F_n(y) sum G^s eta^A over legal words of n inverse steps with all intermediate and terminal labels unit mod 3, F_0=1 on the two units and 0 otherwise. Formulae hold 3-adically. F_n is periodic mod 3^(n+1). We use an explicit positive upper transfer with u>=2^-s, q>=u^2, g>=3^s:
    T f(y) = sum_{legal k>=1} g u q^((k-1)/2) f((2^k y-1)/3) * eta^[k=1]  for odd k
and g q^(k/2) for even k. For s=1 use u=1/2,q=1/4,g=3, exactly. For s=4095/4096 use u=5001/10000, q=2502/10000, g=3; the integer inequalities 5001^4096 > 2*5000^4096 and 2502*10000 >=5001^2 verify domination.

At step n write N=3^n, modulus 3N. The units 1 mod 3 are u_j=4^j mod 3N, j mod N. Put b_j=F_(n-1)((u_j-1)/3). With cyclic indices let C_j=b_j+q C_(j+1), uniquely the infinite geometric tail. The even-exponent row at u_j has g q C_(j+1). The odd-exponent row at 2u_j is
   g u [eta b_(j+1) + q C_(j+2)].
Multiples of 3 have row zero. This preserves *all* legal lifts, with no bound on k, and uses positive coefficients rather than subtracting a discounted term. Its cost is O(3^(n+1)), not enumerating all words or truncating valuations.

Upward rounded integer calculations at scale S=10^9, starting each cyclic recurrence from ceil(max b/(1-q)), then scanning the whole cycle twice backwards, give the following upper maxima M_n*S for the sublinear exponent:
1096852743, 877598000, 771071049, 624091884, 513481638, 419199092, 338675660, 270414667, 219481396, 171273816, 132910088, 105142802, 81878539, 64141053
The linear exponent, with a=3C/4,b=(138 b+75 Cnext)/200 and q=1/4:
1096250001, 876459329, 769584793, 622404398, 511440244, 417549333, 336860957, 268939984, 218178484, 170122652, 131764249, 104171164, 81019358, 63433190
The cyclic initial value dominates the fixed tail because b_j<=max b; every backward step is monotone and upward rounded. The second scan thus gives a bound on each actual cyclic value. These are absolute upper bounds, not floating estimates, even though the integer computation can use JavaScript Numbers: all integer arithmetic before division is <2^53, all outputs as stored <2^32, and the divisions' smallest nonintegral gap is much greater than a double precision ULP here.

## Unweighting the seams, physical price, and actual height

For A<=n/4, eta^A>=eta^(n/4), so the desired unrestricted sum on this subset is <=eta^(-n/4) M_n, with M_n submultiplicative by the positive operator. The table proves M_14 eta^(-14/4)<243/250 for s=4095/4096 and <481/500 for s=1. The exact checks square these inequalities: (m*250)^2*50^7 < (243*S)^2*23^7 and (m*500)^2*50^7 < (481*S)^2*23^7 respectively. For each remainder r=0..13, M_r eta^(-r/4)<=3/2, by raising to the fourth power. Thus the geometric total for linear gain is <=21/(1-481/500)=10500/19<553. In actual escaping debt 3d(x)=2^k d(y)+1 so p(x)/p(y)<=3/2^k. If allowing a dead trit only at the last inverse edge, the full discounted one-step row is <=6/5, and removing the last edge to make a continuing prefix costs at most another eta^(-1/4)<5/4. Thus the extra cost is at most 1.5 times continuing total, giving <1383.

In actual positive heights, exactly
    y/x_n = G prod_(i=1)^n (1+1/(3x_i)).
For distinct positive x_i the product <= exp(H_n/3) <= exp(1/3)n^(1/3). This polynomial loss is absorbed by the geometric 14-step margin, giving sum (y/x_n)^s finite with no lower bound needed on the physical intermediate heights. This is the [peer's injective-history improvement](https://github.com/eliottcassidy2000/each-problem/commit/6890692f916a090b438317f8a642443ef68c95fc) applied to the stronger block pressure. In a hypothetical escaping component histories are injective; if a root is on a cycle, apply the statement to simple paths.

The proof charges the entire low-seam-density bank, including long runs of k=1, but cannot control dense k=1 histories compensated by larger k. The selection that assigns actual birth roots into this bank is not proved, and no Collatz convergence follows.

## Executable integer replay

```javascript
function exact(L=14){let S=1000000000,F=Uint32Array.from([0,S,S]),mod=3,ret=[];for(let m=1;m<=L;m++){let N=mod;mod*=3;let U=new Int32Array(N),B=new Uint32Array(N);let u=1,mxB=0;for(let j=0;j<N;j++){U[j]=u;B[j]=F[(u-1)/3];mxB=Math.max(mxB,B[j]);u=u*4%mod}let G=new Uint32Array(N),s=Math.ceil(10000*mxB/7498);for(let j=N-1;j>=0;j--)s=B[j]+Math.ceil(2502*s/10000);for(let j=N-1;j>=0;j--){s=B[j]+Math.ceil(2502*s/10000);G[j]=s;}let V=new Uint32Array(mod),mx=0;for(let j=0;j<N;j++){let g=G[(j+1)%N],b=B[(j+1)%N],g2=G[(j+2)%N];let a=Math.ceil(7506*g/10000),c=Math.ceil(15003*Math.ceil((4600*b+2502*g2)/10000)/10000);V[U[j]]=a;V[2*U[j]%mod]=c;mx=Math.max(mx,a,c);}ret.push(mx);F=V;}return ret}
const sublinear=exact();
const linear=(function exact(L=14){let S=1000000000,F=Uint32Array.from([0,S,S]),mod=3,ret=[];for(let m=1;m<=L;m++){let N=mod;mod*=3;let U=new Int32Array(N),B=new Uint32Array(N);let u=1,mxB=0;for(let j=0;j<N;j++){U[j]=u;B[j]=F[(u-1)/3];mxB=Math.max(mxB,B[j]);u=u*4%mod}let G=new Uint32Array(N),s=Math.ceil(4*mxB/3);for(let j=N-1;j>=0;j--)s=B[j]+Math.ceil(s/4);for(let j=N-1;j>=0;j--){s=B[j]+Math.ceil(s/4);G[j]=s;}let V=new Uint32Array(mod),mx=0;for(let j=0;j<N;j++){let g=G[(j+1)%N],b=B[(j+1)%N],g2=G[(j+2)%N];let a=Math.ceil(3*g/4),c=Math.ceil((138*b+75*g2)/200);V[U[j]]=a;V[2*U[j]%mod]=c;mx=Math.max(mx,a,c);}ret.push(mx);F=V;}return ret})();
const S=1000000000n;
if (!(5001n**4096n>2n*5000n**4096n && 2502n*10000n>=5001n**2n)) throw Error("bad coefficient");
for(const [v,c,d] of [[sublinear,243n,250n],[linear,481n,500n]]) {
 const m=BigInt(v[13]); if (!((m*d)**2n*50n**7n < (c*S)**2n*23n**7n)) throw Error("block");
 for(const [r,b] of [Number(S),...v].slice(0,14).entries())
   if (!((2n*BigInt(b))**4n*50n**BigInt(r)<=(3n*S)**4n*23n**BigInt(r))) throw Error("remainder");
}
console.log({sublinear,linear});
```

## Archive lenses

- [Ternary two-block entropy](https://github.com/eliottcassidy2000/math/commit/ef6e40f479c48d24454a85058d4fb118ced6dd67): a finite residue block keeps information discarded by averaging; here all target trits retained through the 14-step pressure.
- [Third retirement layer](https://github.com/eliottcassidy2000/math/commit/0d615aa57986509de91d15372ce16210e440f57e): seven quarters appears as an exact support threshold in a different ternary Hamming host. Here 7/4 instead follows from the quarter budget on unit valuations; not the same theorem.
- [Delayed feedback](https://github.com/eliottcassidy2000/math/commit/20297da04ea52bd87da75492bb2c4a9e660801e6): delaying reads loses a provable gain; retaining trits across 14 steps substantially improves the single-row bound. No assumption that a nonuniform physical owner is Haar sampled.

## Independent stronger frequency threshold from the peer's weighted chart

After the 14-block replay, [Littlewood's nine-trit weighted proof](https://github.com/eliottcassidy2000/each-problem/commit/949c27d2263252461600443a89fb5d5582d4f5c7) obtained 59/200 at s=1. Its verified weights F have max 2^30, min 28601223 on units and Q_(9/20)F<=2633/10000 F, excluding the factor 3. One can retain the entire 59/200 sector at a strict sublinear exponent without rerunning the optimization. Set s=1-1/2000000 and u=1/2+1/4000000. The binomial theorem gives (2u)^2000000>2, so u>2^-s. The total extra one-step coefficient mass before discount is sum_(k>=1)(u^k-2^-k)=2/1999999. Thus Q_(u,9/20) F <= [2633/10000 + (2/1999999)(2^30/28601223)]F <26334/100000 F. The last strict inequality is exactly 2*2^30*100000 <4*1999999*28601223. Using 3^s<=3 and undoing the frequency discount leaves rate 79002/100000*(20/9)^(59/200)<1 by 79002^200*20^59<100000^200*9^59. The same polynomial distinct-path correction above removes the need for a paid-wall or minimum intermediate height on injective chains. Hence the 29.5% sector admits a genuine sublinear physical moment too. The 1/4 theorem above has an independent replay, much larger strict exponent saving, and explicit linear constant.
