# Exact washout at row 112 for 42,358,000 guard-compatible splices

The [three-extra-prime certificate](https://github.com/eliottcassidy2000/each-problem/commit/520b056cde580b5d4bfdcce96c9f821b4b0ee8c7) leaves one cheaper bank by sum: extra guards 17 and 31 over 3,5,7. Here are two different results for that bank. The second does **not** fill the gap in the first.

## Free exterior, partial range only

With the same 2^24 actual prime half-gaps starting at 3, dyadic ceilings and parity, the following **4,636,434** tests by right gap index pass at row 238, with arbitrary compatible global changes. They are disjoint half-open ranges.

Use version C of the cited scanner, changing G to 55335 and replacing the small-prime exception by `i<16&&(y==5||y==7||y==17||y==31)`. The first 16 increments cannot wrap G, and later endpoints exceed 31. Version D has the same changes and the larger table there. The initial 500-step phase relaxation and final 500-step continuation relaxation are unchanged. As in that proof, PASS covers a full invocation; for an interrupted run we use only its last completed subblock report. No stop was a nonbinary witness.

    version start       requested end    certified exclusive end    stop
    C           238       2097152          2097152                  PASS
    C       2097152       4194304          2457600                  node limit
    D       2457600       2736128          2736128                  PASS
    C       4194304       5242880          4554752                  node limit
    C       5242880       6291456          6291456                  PASS
    C      11534336      12582912         12025856                  time limit

## Pinned exterior, sharp local theorem

Keep every gap literal outside [4567872,4567905), and fix both endpoint primes 78150773 and 78151819. Inside choose **any** positive half-gaps preserving each dyadic upper bucket and parity. Forbid the running endpoints to be multiples of 3,5,7,17,31. This does not require primality inside the splice.

There are exactly **42,358,000** such words, including the original. Every resulting tape agrees with the actual tape **everywhere from row 112 onward**. Row 111 still differs for at least one word, at right index 4567899. This is a statement of equality, not a claim that the true row 112 is binary. No assertion for splices with a changed exterior.

### Why a bounded check settles every later row

Generate viable endpoints backwards from the prescribed right endpoint. Then run forward from the prescribed left endpoint. At a fixed right index keep the right-edge column of absolute differences through depth 238, truncated just after its last value >1. All deleted bits are forced by the parity recurrence (XOR). Equal columns at the same physical endpoint therefore have identical futures for any common continuation. Counts add under this merge. Before the splice the stored endpoint key is held at the left anchor, after it at the right anchor. The exterior half-gaps used in the column are always literal.

At each date compare each surviving column with the literal column. If two truncated lengths differ the last entry of the longer one is a genuine disagreement, since the shorter has a binary entry there. Otherwise scan back to the last different value. Every compared state extends to a full allowed splice by the backward test. Warm up with 238 literal gaps, so every affected test through that height is present. By right index 4567975 all columns coalesce, including the literal one. Hence the entire row 112 is identical: nothing to the left changed, all intervening entries were checked, and common continuation keeps all future columns equal. Repeated differencing then gives every higher row.

Checkpoints (right index, total extendible prefix words, live states, peak states, deepest difference so far, first right index attaining it):

    4567899 16953540 1372260 1887699 111 4567899
    4567900 33893788 2121255 2121255 111 4567899
    4567904 42358000 962341 2121255 111 4567899
    4567974 42358000 2 2121255 111 4567899
    4567975 42358000 1 2121255 111 4567899

### Replay

C++17 with assertions. A second implementation using contiguous records, open addressing and full-key comparisons produced the identical complete trace.

```cpp
#include<bits/stdc++.h>
using namespace std;
using B=unsigned char;
const int N=1<<24,D=238;
vector<int>pr;
vector<B>lo(N),hi(N);
void init(){
 int t=310248343; vector<bool> c(t/2+1);
 for(int i=3;i*i<=t;i+=2)if(!c[i/2])for(int j=i*i;j<=t;j+=2*i)c[j/2]=1;
 for(int i=3;i<=t;i+=2)if(!c[i/2])pr.push_back(i);
 assert(pr.size()==N+1);
 for(int i=0;i<N;i++){
 int a=(pr[i+1]-pr[i])/2,t=1;while(t<a)t*=2;assert(t<=128);
 int b=t/2+1; b+=((a^b)&1);lo[i]=b;hi[i]=t-((a^t)&1);
 }
}

const int G=55335;

const int L=4567872,R=4567905;
using Edges=map<int, vector<int>>;
Edges edge[R-L];
using ll=long long;
struct Item{ll n;int h;};
string step(const string& z,int g,const array<int,D+1>& p,int lev){
 int a=g;char v[D+1];v[0]=a;int high=(a>1?0:-1);
 for(int j=0;j<lev;j++){
  if(j>=int(z.size())&&a<2)break;
  a=abs(a-(j<int(z.size())?int((B)z[j]):p[j]));
  v[j+1]=a;if(a>1)high=j+1;
 }
 return string(v,high+1);
}
int main(){
 init();set<int>S={pr[R]};
 for(int i=R-1;i>=L;i--){
   set<int>Z;
   for(int x:S)for(int g=lo[i];g<=hi[i];g+=2){
     int y=x-2*g;
     if(y>=pr[L]&&gcd(y,G)==1){Z.insert(y);edge[i-L][y].push_back(g);}
   }
   S=move(Z);
 }
 array<int,D+1>p={},nx={};string t;
 map<int,unordered_map<string,Item>>A;
 A[pr[L]][""]={1,-1};
 int maximum=-1,last=-1;size_t peak=0;
 for(int i=L-D;i<R+D;i++){
  int l=min(D,i-(L-D)),a=(pr[i+1]-pr[i])/2;
  nx[0]=a&1;for(int j=0;j<l;j++)nx[j+1]=nx[j]^p[j];
  t=step(t,a,p,l);
  decltype(A) Bk;
  for(auto&[x,M]:A){
   vector<int>Gaps=(i<L||i>=R)?vector<int>{a}:edge[i-L][x];
   for(int g:Gaps){
    auto& T=Bk[i<L?x:(i<R?x+2*g:x)];
    for(auto&[z,v]:M){
     string w=step(z,g,p,l);int h=v.h;
     if(w!=t){
      int j=int(max(w.size(),t.size()))-1;
      while(j>=0&&j<int(min(w.size(),t.size()))&&w[j]==t[j])j--;
      assert(j>=0);h=max(h,j);
      if(j>maximum){maximum=j;last=i;}
     }
     auto[it,ok]=T.try_emplace(move(w),Item{v.n,h});
     if(!ok){it->second.n+=v.n;it->second.h=max(it->second.h,h);}
    }
   }
  }
  p=nx;A.swap(Bk);
  ll n=0;size_t k=0;
  for(auto&[x,M]:A){k+=M.size();for(auto&[w,v]:M)n+=v.n;}
  peak=max(peak,k);assert(k<5000000);
  if(i>=L)cout<<i<<" "<<n<<" "<<k<<" "<<peak<<" "<<maximum<<" "<<last<<endl;
  if(i>=R-1&&k==1){assert(n==42358000);assert(A.size()==1&&A.begin()->first==pr[R]);break;}
 }
}
```

The unrestricted two-guard row-238 test, as well as Gilbreath's conjecture, remains open in this calculation.
