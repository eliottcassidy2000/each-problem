# Positive bandlimit for seven-sector cover: elementary explicit thresholds

Chronological source: opus-2026-06-20:S7, [commit](https://github.com/eliottcassidy2000/math/commit/de27ae86b4f966c82859f1af38f44a82e2cf6b60), [actual reflection](https://github.com/eliottcassidy2000/math/blob/de27ae86b4f966c82859f1af38f44a82e2cf6b60/07-reflections/the-wide-bound-must-bandlimit-not-absolute-value-opus-0620s7.md), and threshold script. The source motivates avoiding divergent absolute Fourier sums. Here a positive approximation to the full marked cover indicator gives an elementary alternative with no Selberg majorant/minorant product estimates.

Let E={0,e_1,...,e_l}, k=l+1, all nonzero e_i integers. F(x_1,...,x_l) is the indicator that the sector labels floor(7x_i) mod 7, together with the anchored label 0, exhaust all seven labels. M(E)=integral F(e_1 t,...,e_l t) dt. Its independent uniform mean is I_k=sum_{j=0}^6(-1)^j binom(6,j)((7-j)/7)^(k-1).

## An elementary finite-frequency smoothing

Use K_m(t)=|sum_{j=0}^{m-1} exp(2 pi i jt)|^4 / M_m, where M_m=(2m^3+m)/3. It is nonnegative with total mass 1 and Fourier degree D=2m-2. The normalization follows by summing squares of the triangular coefficients a_i=(m-|i|)_+ of the squared absolute sum. Convolve F with the product of l copies of K_m, giving F_m.

The difference of F at two inputs is at most the number of coordinates whose sector label changes. Every nonzero integer coordinate e_i t is uniform mod 1; given shift h, its probability of crossing a marked sector boundary is at most 7||h|| by union bound. Thus
|M(E)-integral F_m(e_1 t,...,e_l t)dt| <= 7(k-1) J_m,
where J_m=integral ||t|| K_m(t)dt.
The integral of the trigonometric polynomial retains exactly coefficients n with sum_i n_i e_i=0 and |n_i|<=D. Moreover each coefficient with a nonzero n_i divisible by 7 vanishes, because on the corresponding sector F is constant and the character integrates to zero. Therefore if NO nonzero such relation with every nonzero coordinate not divisible by 7 occurs, the smoothed integral is exactly I_k. Full box dissociation is a sufficient special case. The anchor zero is kept fixed and is NOT a free relation coordinate.

This proof does not require the source's claimed support>=6 filter. Indeed the same source commit has a two-body coupling calculation. For the exact anchored cover indicator a two-coordinate character with residues (+1,-1) has nonzero coefficient: fix their sector labels and integrate out all other coordinates. Let h_j denote the probability the remaining k-3 independent labels hit j specified missing colors. The discrete sum at the character is (2-7)h_4+(7-3)h_5+h_6=-5h_4+4h_5+h_6, strictly negative for k>=8, since h_4>h_5>=h_6. In particular on the pair of speeds 1,8 the relation (8,-1) has exactly these residues and the continuous sector integrals are nonzero. Thus the weaker support>=6 condition is not substituted for the full relevant-band condition without another cancellation proof.

## Exact moment and rational thresholds

The Fourier coefficients of K_m are c_n=(sum_i a_i a_(n-i))/M_m. The elementary absolutely convergent Fourier series of ||t|| is 1/4 - (2/pi^2)sum_{n positive odd} cos(2 pi n t)/n^2. Hence
J_m=1/4-(2/pi^2) sum_{1<=n<=2m-2, n odd} c_n/n^2.
All c_n are nonnegative. Use pi<22/7, for example by the positive integral of x^4(1-x)^4/(1+x^2) on [0,1] equaling 22/7-pi, to bound J_m ABOVE by the rational expression obtained with 2/pi^2 replaced by 98/484.

For k=8,9,10,11 and the archive caps 2243/5880,1979/4004,55/91,25/91, the following m,D satisfy I_k+7(k-1)J_m<cap using the rational upper bound:
k=8 m=30 D=58 cert<0.378723;
k=9 m=28 D=54 cert<0.490749;
k=10 m=28 D=54 cert<0.592090;
k=11 m=152 D=302 cert<0.274135.
Compared with the source's 157/145/141/690, these use smaller bandwidth but an explicitly stronger relation condition; do not claim inclusion of every bank passing the source's support-only test. Lacunary E={0,1,L,...,L^(k-2)} with L>D is fully dissociated by leading-term domination. The undissociated wide branch remains distinct.

## Exact rational replay

```js
const abs=x=>x<0n?-x:x;
function gcd(a,b){while(b)[a,b]=[b,a%b];return abs(a)}
function R(n,d=1n){let g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
function C(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
function iid(k){let sum=0n;for(let t=0;t<=6;t++)sum+=(t%2?-1n:1n)*C(6,t)*BigInt(7-t)**BigInt(k-1);return R(sum,7n**BigInt(k-1))}
const caps={8:R(2243n,5880n),9:R(1979n,4004n),10:R(55n,91n),11:R(25n,91n)};
function bound(m){let M=BigInt((2*m*m*m+m)/3),S=R(0n);
 for(let n=1;n<=2*m-2;n+=2){let a=0n;for(let i=-m+1;i<m;i++){
 let b=m-Math.abs(n-i);if(b>0)a+=BigInt((m-Math.abs(i))*b)}
 S=add(S,R(a,M*BigInt(n*n)))}
 return add(R(1n,4n),neg(mul(R(98n,484n),S)))}
let out={};for(let m=2;m<=300;m++){let v=bound(m);for(let k of [8,9,10,11])
 if(!out[k]&&lt(add(iid(k),mul(R(BigInt(7*(k-1))),v)),caps[k]))out[k]={m,D:2*m-2};
 if(Object.keys(out).length===4)break}
console.log(out);
```

This positive averaging proof is a marked phase analogue of Hadwiger–Nelson's actual two-step regularization: localization and an integrated error are distinct from pointwise certificate uniformity. It gives a restricted wide-bank theorem, not unrestricted LRC.
