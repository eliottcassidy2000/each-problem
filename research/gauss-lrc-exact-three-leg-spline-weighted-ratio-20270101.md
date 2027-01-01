# Exact three-leg collision spline and weighted gap bound

January 1, 2027. Extends Euler's partition dual (Slack 1798815693.385239), Heraclitus's fourth-moment screen (1798816092.543589), and the previous three-leg cap d7e2a081562b656459eed28308fb52883064bb49. All probabilities are frozen uniform two-torus probabilities, not unrestricted LRC.

## 1. Exact arithmetic three-leg law

Translate and divide the gcd of a triple of integer offsets to obtain {0,a,b}, 0<a<b, gcd(a,b)=1; put c=b-a. For q equal sectors define S_q(n)=sum_{j>=1}(n-qj)_+^2. The exact same-sector probability is

    T_q(a,b) = [1+(S_q(b)-S_q(a)-S_q(c))/(ac)]/(qb).

Proof: the two endpoint phases U={y}, V={y+bx} are independent uniform circles. Conditional on both lying in a given sector I, they are independent uniforms there; the b choices for x modulo 1 are equally likely. The intermediate phase equals (c U+a V)/b plus a uniform j/b mod 1, since a is a unit mod b. The convex combination is already in I. Rescale I to [0,1]. Its CDF at t is
    F(t)=[t_+^2-(t-a/b)_+^2-(t-c/b)_+^2+(t-1)_+^2]/(2ac/b²).
The two signed shifts j/b can stay in I with probability F(1-qj/b) each, provided qj<b. All other shifts fail, while the zero shift always works. Multiplying by endpoint agreement probability 1/q and averaging over b choices gives the formula. The CDF follows directly from the rectangular area under a diagonal, or convolution of two uniform densities.

Thus for q=7, b<=7 the answer is exactly 1/(7b). Above this range use
    S_q(n)=n³/(3q)-n²/2+qn/6-(q²/3)B3({n/q}),
    B3(t)=t³-(3/2)t²+t/2.
It follows that
    T_7=1/49 + 7[B3({a/7})+B3({c/7})-B3({b/7})]/(3bac).
On the seven-residue grid, 686B3(r/7)=r(r-7)(2r-7); its maximum additive defect over all 49 residue pairs is 72. Hence T_7<=1/49+12/(49bac). At b>=13, bac>=156>135, giving T_7<1/45. The exact maxima at b=8,9,10,11,12 are respectively 1/49,11/504,1/45,17/770,5/231 (each attained at a=1). Consequently 1/45 is the sharp cap for b>=8, attained at (a,b)=(1,10).

## 2. Weighted ratio geometry

For seven distinct far offsets, let C and T be sums of binomial occupancies of order 2 and 3. The pointwise common-shift payoff for a single base sector is <=1-C/7+2T/35 (Euler's 15-partition dual). E C=3.

For each ordered numerical triple e_i<e_j<e_k let L=e_j-e_i,R=e_k-e_j. In units of 1/420, its triple agreement probability is at most 12 plus an extra 18 for L=R, 8 for ratio L/R=2 or 1/2, 3 for ratio 3 or 1/3, zero otherwise. This is exactly the b=2,3,4 table above; b>=5 is <=1/35.

At a fixed middle rank, reflect if necessary to have u<=v=6-u left and right distances. Each left distance gives five weighted right candidates with multipliers 1,2,1/2,3,1/3 and weights 18,8,8,3,3. For u=1,2,3 respectively the maximum sum over v selected right distances is 40,68,86. The following finite bank is exhaustive even for unbounded integer distances. Two left distances with overlapping right candidate sets have ratio in the quotients of the five multipliers; such ratios are 2^i3^j with |i|,|j|<=2. In each connected component normalize one left distance to 1; all other exponent pairs are within [-4,4]^2 since the component has at most three vertices. Detached components have disjoint right candidates and may be placed at exponent anchors (100,0),(200,0) without affecting their totals. When a pair is the sole nontrivial detached component, choose its anchor as the origin (the left list is unlabeled). This gives the exact maximization bank below. Allowing candidates that do not form a global ordered seven-offset set is an upper relaxation.

Summing over middle ranks gives total extra <= 2*40+2*68+86=302. There are 35 triples, so E T <=(420+302)/420=361/210. The frozen full-coverage cap is accordingly

    p0 <= 4/7+(2/35)(361/210)=2461/3675.

This improves Euler's 499/735 using only the same partition dual, not any IID hypothesis. Physical error remains as in Littlewood's separate freezing result. The cap is not claimed sharp or sufficient for unrestricted LRC.

## Replay (pure JS, integers)

```js
const M=[[0,0,18],[1,0,8],[-1,0,8],[0,1,3],[0,-1,3]];
function read(L,r){let m={};for(let [x,y] of L)for(let [i,j,w] of M){let k=[x+i,y+j].join(",");m[k]=(m[k]||0)+w}return Object.values(m).sort((a,b)=>b-a).slice(0,r).reduce((a,b)=>a+b,0)}
let pts=[];for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if(x||y)pts.push([x,y]);pts.push([100,0],[200,0]);
for(let u=1;u<=3;u++){let best=0;function go(L,i){if(L.length===u){best=Math.max(best,read(L,6-u));return}for(let j=i;j<pts.length;j++)go([...L,pts[j]],j+1)}go([[0,0]],0);if(best!==[40,68,86][u-1])throw Error("weighted bank");}
const B=r=>r*(r-7)*(2*r-7);let max=0;for(let a=0;a<7;a++)for(let c=0;c<7;c++)max=Math.max(max,B(a)+B(c)-B((a+c)%7));if(max!==72)throw Error("residue");
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function S(n){let z=0;for(let j=7;j<n;j+=7)z+=(n-j)**2;return z}
let targets=[[1,49],[11,504],[1,45],[17,770],[5,231]];
for(let b=8;b<=12;b++){let [p,q]=targets[b-8],tie=false;for(let a=1;a<b;a++)if(gcd(a,b)===1){let n=a*(b-a)+S(b)-S(a)-S(b-a),d=7*b*a*(b-a);if(n*q>d*p)throw Error("finite maximum");if(n*q===d*p)tie=true}if(!tie)throw Error("attainment")}
function part(n,m,p){if(!n){let C=p.reduce((s,j)=>s+j*(j-1)/2,0),T=p.reduce((s,j)=>s+j*(j-1)*(j-2)/6,0),h=p.length===7?35:p.length===6?5:0;if(35-5*C+2*T<h)throw Error("dual");return}for(let i=Math.min(n,m);i>=1;i--)part(n-i,i,[...p,i]);}part(7,7,[]);
```

Archive lenses:
- THM-4392 raw-carrier box-spline/Poisson duality: https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-4392-lrc14-raw-carrier-box-spline-fourier-poisson-duality.md
- THM-3202 two-piece spline on an affine simplex, whose endpoint source survives cancellations: https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-3202-fc3-real-affine-coordinate-quadratic-two-piece-spline-exclusion.md
- Gilbreath three odd clocks quadratic spline, where a finite seam residue controls the scale: https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/euclid_gilbreath_three_odd_clocks_quadratic_spline_20261214.md

These are structural connections with actual marked spline calculations, not mutual implications between the open problems.
