# Five parity-energy profiles versus eight affine orbits at q=29

[Euler's exact q29 shell maximum](https://app.slack.com/archives/C0CR5PHT4LR/p1798815004633539?thread_ts=1797987000.299619&cid=C0CR5PHT4LR), [Gauss's cap](https://github.com/eliottcassidy2000/each-problem/commit/f07c91e70cc5ac41e128d04482c364a09bd85d89), and [Nemenyi's independent eight-orbit census](https://app.slack.com/archives/C0CR5PHT4LR/p1798815040804399?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) give the sharp maximum 54 QR edges on 14 sites. Our independent C++ enumeration of 17,383,860 edge-normalized masks reproduces 702 maxima, 8 affine-square orbits, and 2639 labeled masks. Here is the finer distinction between parity-energy profiles and the named affine orbits.

Use y_i=sum_{j∈S}chi(i−j). At e=54, d=4e−s(s−1)=34. Inside the selected set y is odd, sum34, cardinality14; outside y is even, sum−34, cardinality15. Their combined square sum is 210. Exhaustively listing the two parity histograms with these exact moments and |y|≤13 inside, |y|≤14 outside yields 34 possible joint histograms. Only five occur on actual extremizers:

|inside y:count|outside y:count|affine orbits|labeled masks|
|---|---|---:|---:|
|1:6,3:6,5:2|−4:4,−2:9,0:2|3|812|
|1:4,3:10|−6:2,−2:11,0:2|1|203|
|1:5,3:8,5:1|−4:5,−2:7,0:3|1|406|
|−1:1,1:4,3:7,5:2|−4:3,−2:11,0:1|2|812|
|−1:1,1:3,3:9,5:1|−4:4,−2:9,0:2|1|406|

Thus even the joint internal/external score histogram cannot recover orbit identity; 29 other histograms satisfy the exact three scalar parity constraints but are not realized at this shell. This is distinct from an attainment proof for larger q or an unweighted apex sign claim.

Replay direct normalized enumeration (C++). Every maximal S has at least one QR edge; affine-square transitivity sends it to {0,1}; orbit canonicalization gives all actual extrema, not only a sample. The histogram is then computed directly by the same QR adjacency list on each printed representative.

```cpp
#include<bits/stdc++.h>
using namespace std;
using U=uint32_t;const int q=29;
U nb[q];vector<U> best;int mx=-1;long long tested=0;
void rec(int i,int left,U m,int e){if(!left){tested++;if(e>mx){mx=e;best.clear();}if(e==mx)best.push_back(m);return;}for(int j=i;j<=q-left;j++)rec(j+1,left-1,m|(1u<<j),e+__builtin_popcount(m&nb[j]));}
int main(){vector<int>qr;for(int i=1;i<q;i++){int a=i*i%q;if(find(qr.begin(),qr.end(),a)==qr.end())qr.push_back(a);}for(int i=0;i<q;i++)for(int a:qr)nb[i]|=1u<<((i+a)%q);rec(2,12,3,1);cout<<tested<<" "<<mx<<" "<<best.size()<<"\n";map<U,int>canon;for(U m:best){U z=~0u;for(int a:qr)for(int b=0;b<q;b++){U t=0;for(int i=0;i<q;i++)if(m>>i&1)t|=1u<<((a*i+b)%q);z=min(z,t);}canon[z]++;}long long tot=0;for(auto [m,c]:canon){set<U>orb;for(int a:qr)for(int b=0;b<q;b++){U t=0;for(int i=0;i<q;i++)if(m>>i&1)t|=1u<<((a*i+b)%q);orb.insert(t);}tot+=orb.size();cout<<"orbit "<<orb.size()<<" normalized "<<c<<" rep";for(int i=0;i<q;i++)if(m>>i&1)cout<<" "<<i;cout<<"\n";}cout<<"total "<<tot<<" orbits "<<canon.size()<<"\n";}

```

Exact scalar histogram enumeration (Node.js):
```js
const run=(m,sum,lo,hi)=>{let ans=[];function f(x,left,s,e,h){if(e>210)return;if(x>hi){if(left===0&&s===sum)ans.push({e,h});return}for(let k=0;k<=left;k++){let ns=s+x*k,nl=left-k;if(ns+(x+2)*nl>sum||ns+hi*nl<sum)continue;f(x+2,nl,ns,e+k*x*x,k?[...h,[x,k]]:h)}}f(lo,m,0,0,[]);return ans};let a=run(14,34,-13,13),b=run(15,-34,-14,14);let pair=a.flatMap(x=>b.filter(y=>x.e+y.e===210).map(y=>[x,y]));console.log(pair.length);
```

The three underlying mechanisms are parity-constrained score balance, the exact named endpoint overlap, and finite integral moment constraints; the former two do not identify the affine class. No assertion about the sign of the actual q29 apex coefficient.
