# S105d — all-order monotonicity, not the guessed quadratic decrement

Source: [S105d exact ratios](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855). The guessed 1/3−k(k+2)/180 with k=n−4 fails already at n=7 and eventually becomes negative. The actual order-seven ratio is 131/504 and order-eight 131/560.

Theorem: V_n=Var(H)/mu² is strictly decreasing for every n>=4, with V_3=V_4=1/3.

Proof uses the established [all-degree energy bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): E_(2k)(n)<= (4/n)^k/k!. E2(n)−E2(n+1)=2(n−3)/(n(n−1)(n+1)). The fourth term E4=2(n−4)^2/(n)_4 decreases for n>=6: set m=n−4, compare (m+5)m² against (m+1)^3; their difference 2m²−3m−1>0 at m>=2. At n>=12 the possible entire increase of levels six-and-higher is bounded above by their sum at n+1, at most
 sum_{k>=3} (4/(n+1))^k/k! <= 64/[6(n+1)^2(n−3)]
using 1/k!<=1/6 and a geometric tail. Relative to the E2 decrement this upper bound is (16/3)n(n−1)/[(n+1)(n−3)^2] <=256/(27n)<1 for n>=12. Hence the decrease of the first term alone pays for every omitted higher-level increase, with E4 already decreasing. The remaining n=4,...,11 are checked by the exact rational energy formula.

Exact ratios through n=15 and replay (BigInt):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function add([a,b],[c,d]){let x=a*d+c*b,y=b*d,g=gcd(x,y);return[x/g,y/g]}function choose(n,k){if(k<0||k>n)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}function fall(n,k){let x=1n;for(let i=0;i<k;i++)x*=BigInt(n-i);return x}function energies(n){let E=[];for(let k=1;2*k<n;k++){let x=n-2*k,a=0n;for(let p=1;p<=Math.min(k,x);p++)a+=(1n<<BigInt(p))*choose(k-1,p-1)*choose(x,p);let b=fall(n,2*k),g=gcd(a,b);E.push([a/g,b/g])}return E}function sum(n){return energies(n).reduce(add,[0n,1n])}function replay(){let out=[],prev=[1n,3n];for(let n=4;n<=15;n++){let v=sum(n);if(v[0]*prev[1]>prev[0]*v[1])throw Error("not monotone "+n);out.push([n,v.map(String).join("/")]);prev=v}return out}
console.log(replay());
```
This establishes monotonicity without interpolating the finite data or neglecting levels that first appear at a new order. The 1/3 endpoint is a small-order coincidence; the prior asymptotic 2/n and the later third-moment proof characterize the true typical scale. It is an average over uniformly oriented tournaments, not a bound on every named tournament.
