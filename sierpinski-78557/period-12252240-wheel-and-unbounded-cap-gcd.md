# Sierpiński five-candidate 12,252,240 wheel and unrestricted-prime period obstruction

[PrimeGrid](https://www.primegrid.com/forum_thread.php?id=1647) still leaves five candidates below 78557: 21181,22699,24737,55459,67607. This is a bounded covering obstruction, not a proof of the minimum. Five actual positive-exponent prime witnesses remain the direct target.

Extend the [720720 mixed-order wheel](https://github.com/eliottcassidy2000/each-problem/commit/b540de7facc50ef29d2bf80f6db8333f39d7f484) by 17, giving T=12,252,240, then raise prime cap 500,000 to 5,000,000. A prime hits one exponent residue modulo ord_q(2); only orders dividing T are admitted.

| bank | 21181 | 22699 | 24737 | 55459 | 67607 |
|---|---:|---:|---:|---:|---:|
|720720 at cap500k, lifted by17|251328|112506|286926|394893|88264|
|old orders, cap5m|251328|112506|286926|394893|88264|
|17-containing orders, cap500k|249088|103102|285530|357749|83650|
|17-containing orders, cap5m|249088|103099|285530|357749|83650|

Only one additional prime above 500k affects the final bank: 1,633,633, three strikes in the 22699 row. The exact replay enumerated 383 eligible primes, 411 candidate rows and 6,436,899 order-loop steps. Every term above cap has a proper divisor when marked; explicit trial division checked all smaller positive terms (n<=7 for first three candidates; n<=6 last two).

**Unrestricted cap:** the least positive survivors are (20,190,7,46,27). For each corresponding term N, gcd(N,2^12252240−1)=1 by exact modular powering. Consequently NO finite prime cover having period dividing 12,252,240 exists for any candidate, regardless of prime size. This does not imply any term is prime or that any candidate is eliminated; these witness terms are composite. The stronger previously proved CRT-digit bounds remain valid.

C++ replay (executed):
```cpp
#include<bits/stdc++.h>
using namespace std;using ll=long long;
ll mp(ll a,ll e,ll p){ll y=1;while(e){if(e&1)y=y*a%p;a=a*a%p;e>>=1;}return y;}
int main(){int C=5000000,T=720720*17;vector<char> prime(C+1,1);prime[0]=prime[1]=0;for(int p=2;p<=C/p;p++)if(prime[p])for(int j=p*p;j<=C;j+=p)prime[j]=0;
int K[]={21181,22699,24737,55459,67607};vector<vector<unsigned char>> alive(5,vector<unsigned char>(T,1));vector<int> count(5,T);int hit=0;long long loops=0;struct Row{int p,d,r,ki;};vector<Row> rows;
for(int p=3;p<=C;p+=2)if(prime[p]&&mp(2,T,p)==1){int d=T;for(int q:{2,3,5,7,11,13,17})while(d%q==0&&mp(2,d/q,p)==1)d/=q;ll target[5];for(int i=0;i<5;i++)target[i]=K[i]%p?p-mp(K[i],p-2,p):-1;ll x=1;for(int e=0;e<d;e++){for(int i=0;i<5;i++)if(x==target[i])rows.push_back({p,d,e,i});x=2*x%p;}loops+=d;hit++;}
auto mark=[&](Row z){int gain=0;for(int r=z.r;r<T;r+=z.d)if(alive[z.ki][r]){alive[z.ki][r]=0;count[z.ki]--;gain++;}return gain;};
auto print=[&](string label){cout<<label;for(int c:count)cout<<" "<<c;cout<<"\n";};
for(auto z:rows)if(z.p<=500000 && z.d%17!=0)mark(z);print("720720 cap500k lifted");
for(auto z:rows)if(z.p>500000 && z.d%17!=0)mark(z);print("720720 cap5m lifted");
for(auto z:rows)if(z.d%17==0 && z.p<=500000)mark(z);print("12252240 cap500k added17");
vector<pair<int,int>> impact;for(auto z:rows)if(z.d%17==0 && z.p>500000){int c=mark(z);if(c)impact.push_back({z.p,c});}print("12252240 cap5m");
cout<<"rows "<<rows.size()<<" eligible "<<hit<<" loops "<<loops<<" final new primes "<<impact.size()<<"\n";
for(auto [p,c]:impact)cout<<"impact "<<p<<" "<<c<<"\n";for(int i=0;i<5;i++){int first=-1;for(int n=1;n<=T;n++)if(alive[i][n%T]){first=n;break;}cout<<K[i]<<" least+ "<<first<<"\n";}
}
```

Independent exact checks (executed):

```js
function mp(x,e,n){let y=1n;while(e){if(e&1n)y=y*x%n;x=x*x%n;e>>=1n}return y}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(const [k,n] of [[21181,20],[22699,190],[24737,7],[55459,46],[67607,27]]){
 let N=(BigInt(k)<<BigInt(n))+1n;if(gcd(mp(2n,12252240n,N)-1n,N)!==1n)throw Error("period witness")
}
let cov=[[3,2,0],[5,4,1],[7,3,1],[13,12,11],[19,18,15],[37,36,27],[73,9,3]];
for(let n=0;n<36;n++)if(!cov.some(([p,d,a])=>n%d===a&&(78557n*mp(2n,BigInt(n),BigInt(p))+1n)%BigInt(p)===0n))throw Error("cover");
for(let [k,maxn] of [[21181,7],[22699,7],[24737,7],[55459,6],[67607,6]])for(let n=1;n<=maxn;n++){let N=k*2**n+1,ok=false;for(let p=2;p*p<=N;p++)if(N%p===0){ok=true;break}if(!ok)throw Error("small prime")}
```

The seven Selfridge rows cover every residue mod36 with proper divisors for every n>=1 (all terms exceed 73). Thus 78557 is a Sierpiński number, but minimality remains open. Increasing the cap on the old order bank alone eliminated zero additional classes; an actual new order coordinate is more informative than another fixed-order prime pass.
