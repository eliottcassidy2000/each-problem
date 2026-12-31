# The contact cube computes simple edges and all dart multiplicities together

Follow-up to [S217 canonical augmentation](https://github.com/eliottcassidy2000/each-problem/commit/1238dceef11d66aa0d24a564b3798caeb30cd125), [S211's correction](https://github.com/eliottcassidy2000/each-problem/commit/e3a61d5f87a12af647b828305e0c4fa02dc62083) and [the triple-parallel theorem](https://github.com/eliottcassidy2000/each-problem/commit/2d1fccb85434662a856f7e4d99248e72108f2eeb). No converse merger.

Take each (n−1)-tournament P once up to isomorphism. Its binary cube vertex S adds a vertex v beating S and losing to the others. Label S by the ordinary unrooted canonical ID of that extension. Direct each cube edge from S to S minus one i.

**Bijection.** Across the cubes, Aut(P)-orbits of directed cube edges are exactly tournament flip darts, i.e. isomorphism types of boards with a specified physical arc. Both endpoint IDs are read directly off that edge. Indeed from a dart delete its tail and retain the tail's original out-neighborhood and the marked head. Every way of identifying the remainder with P differs by an automorphism of P. Reversing this construction gives back the arc and unmarking gives the two endpoint types. The reverse dart generally lives in a different chart (the former head is now the tail). A loop must not be dropped or halved. The same construction gives a k-face for a vertex with k marked outgoing arcs to be reversed together, with initial and final IDs at opposite corners.

**Burnside check.** The polynomial counting these marked outward stars by size, including size zero, is

    Σ_{λ odd partition of n−1} 2^o(λ) / z_λ · Π_{l in λ}(2+x^l).

Here o(λ)=Σ floor(l/2)+Σ_{i<j}gcd(l_i,l_j), and z is the usual cycle centralizer order. Even cycles reverse some antipodal edge and cannot fix P. Otherwise each edge orbit supplies one bit; each vertex cycle is entirely incoming, entirely outgoing and unmarked, or entirely outgoing and marked. At n=9 the resulting coefficient list by direct rational evaluation is

    1716608 6847200 11959808 11951328 7475200 2997728 753152 108512 6880.

**Implementation.** Visit only the least mask of each orbit. At that mask, take the least head in each orbit of its stabilizer on the set bits. The lower endpoint is strictly smaller numerically and already has a label. Thus the n=9 pass canonicalizes 1,716,608 rooted charts, not 6,895,296 physically flipped boards; it also generates the entire next census without a second augmentation stage. The code uses exact ordered partition refinement by outcounts and individualizes every tie in the first stable nonsingleton part. Every result is a literal adjacency word. Relabelling transports the recursion tree and its leaves, so minimizing gives a complete key. All orderings attaining the minimum form one free transitive automorphism set, yielding the group maps used by the cube. The fixed-size arrays below are for n≤9.

**Exact replay.** For each size the two histogram lines following the totals count ordered off-diagonal class pairs by multiplicity, then classes with loops by diagonal multiplicity. Zero bins omitted. The code checks the reverse multiplicity of each occupied pair with smaller source ID, and the edge-orbit bijection proves symmetry. Triple counts binom(m,3), excess counts binom(m−1,2) only on occupied nonloops. At nine the discrepancy is the 26 ordered pairs of multiplicity four. This does not extrapolate the maximum beyond nine.

```text
2 classes 1 rooted 2 darts 1 E 0 triple 0 excess 0

1:1 
3 classes 2 rooted 4 darts 4 E 1 triple 0 excess 0
1:2 
2:1 
4 classes 4 rooted 12 darts 16 E 5 triple 0 excess 0
1:10 
3:2 
5 classes 12 rooted 48 darts 88 E 30 triple 2 excess 2
1:50 2:8 3:2 
1:2 2:2 3:2 4:1 
6 classes 56 rooted 296 darts 704 E 290 triple 12 excess 10
1:522 2:52 3:4 4:2 
1:15 2:6 3:6 4:2 5:1 
7 classes 456 rooted 3040 darts 8912 E 4086 triple 28 excess 24
1:7776 2:380 3:12 4:4 
1:126 2:43 3:20 4:9 5:2 6:1 
8 classes 6880 rooted 54256 darts 188288 E 91161 triple 86 excess 78
1:179578 2:2682 3:54 4:8 
1:1666 2:431 3:127 4:37 5:14 6:3 7:1 
9 classes 191536 rooted 1716608 darts 6847200 E 3380751 triple 382 excess 356
1:6731030 2:30168 3:278 4:26 
1:36178 2:6585 3:1308 4:284 5:68 6:21 7:2 8:1
```

```cpp
// g++ -O3 -std=c++17 -o cubed cubed.cpp && ./cubed
#include <bits/stdc++.h>
using namespace std;
using Key=uint64_t;
using Vec=array<int,9>;
int popc(int x){return __builtin_popcount(x);}
struct Lab {
 int n; Vec adj; Key best; vector<Vec> mins;
 void leaf(Vec C,bool keep){
   Key w=0; Vec u{};
   for(int i=0;i<n;i++)u[i]=__builtin_ctz(C[i]);
   for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)
     w=w*2+((adj[u[i]]>>u[j])&1);
   if(w<best){best=w;if(keep)mins.clear();}
   if(keep&&w==best)mins.push_back(u);
 }
 void run(Vec C,int k,bool keep){
   while(k<n){
     Vec D{}; int l=0;
     for(int i=0;i<k;i++){
       if(popc(C[i])==1){D[l++]=C[i];continue;}
       pair<Key,int> A[9]; int a=0;
       for(int t=C[i];t;t&=t-1){
         int v=__builtin_ctz(t);Key x=0;
         for(int j=0;j<k;j++)x=16*x+popc(C[j]&adj[v]);
         A[a++]={x,v};
       }
       sort(A,A+a);
       for(int j=0;j<a;j++){
         if(!j||A[j].first!=A[j-1].first)l++;
         D[l-1]|=1<<A[j].second;
       }
     }
     if(l==k)break;
     C=D;k=l;
   }
   if(k==n){leaf(C,keep);return;}
   int i=0;while(popc(C[i])==1)i++;
   for(int t=C[i];t;t&=t-1){
     Vec D=C;for(int j=k;j>i+1;j--)D[j]=C[j-1];
     D[i]=t&-t;D[i+1]=C[i]^D[i];run(D,k+1,keep);
   }
 }
 Key canon(Vec a,int N,bool keep=false){
   adj=a;n=N;best=~Key(0);mins.clear();Vec C{};C[0]=(1<<n)-1;
   run(C,1,keep);return best;
 }
};
int main(){
 vector<Vec> bases(1,Vec{});
 for(int k=1;k<=8;k++){
   Lab L; vector<Vec> next; unordered_map<Key,int> ids;
   vector<Key> darts;
   long long vertices=0;
   int N=1<<k;
   for(Vec P:bases){
     L.canon(P,k,true);vector<Vec> aut;
     for(Vec w:L.mins){
       Vec p{};for(int i=0;i<k;i++)p[L.mins[0][i]]=w[i];aut.push_back(p);
     }
     int target[256];fill_n(target,N,-1);
     for(int s=0;s<N;s++)if(target[s]<0){
       vertices++;
       Vec a=P;a[k]=s;
       for(int i=0;i<k;i++)if(!(s>>i&1))a[i]|=1<<k;
       auto [it,ok]=ids.emplace(L.canon(a,k+1),int(next.size()));
       if(ok)next.push_back(a);
       int t=it->second, bits=s;
       for(Vec p:aut){
         int u=0;for(int j=s;j;j&=j-1)u|=1<<p[__builtin_ctz(j)];
         target[u]=t;
         if(s==u)for(int j=s;j;j&=j-1){
           int i=__builtin_ctz(j);if(p[i]<i)bits&=~(1<<i);
         }
       }
       for(int j=bits;j;j&=j-1){
         int b=target[s^(j&-j)];assert(b>=0);
         darts.push_back((Key(t)<<32)|Key(b));
       }
     }
   }
   sort(darts.begin(),darts.end());
   map<int,int> loop,non;long long excess=0,tri=0,off=0;
   for(size_t i=0,e=0;i<darts.size();i=e){
     while(e<darts.size()&&darts[e]==darts[i])e++;
     Key a=darts[i]>>32,b=uint32_t(darts[i]);int m=e-i;
     if(a==b)loop[m]++;
     else{
       if(a<b){auto z=equal_range(darts.begin(),darts.end(),(b<<32)|a);assert(z.second-z.first==m);}
       non[m]++;off++;excess+=(m-1)*(m-2)/2;tri+=m*(m-1)*(m-2)/6;
     }
   }
   cout<<k+1<<" classes "<<next.size()<<" rooted "<<vertices<<" darts "<<darts.size()<<" E "<<off/2<<" triple "<<tri<<" excess "<<excess<<endl;
   for(auto &H:{non,loop}){for(auto [a,b]:H)cout<<a<<":"<<b<<" ";cout<<endl;}
   bases.swap(next);
 }
}
```
