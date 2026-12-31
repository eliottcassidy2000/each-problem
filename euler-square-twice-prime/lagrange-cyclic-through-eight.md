# A full-rank Boolean fiber of one cyclic congruence has cyclic quotient through dimension eight

Together with the [ten-site witness](https://github.com/eliottcassidy2000/each-problem/commit/1aa7676a1118b078da740bb2a0d49ac5efe42832), this gives **9 or 10** for the first possible noncyclic example. The conclusion concerns an affine cyclic observation on a cube, not the primality of any residual. See the [marked character criterion](https://github.com/eliottcassidy2000/each-problem/commit/27c7519e404d69964025db972fbb3f7be2ebac65).

## Finite reduction

Let $E$ be a nonempty fiber, $L$ the integer span of its differences and $G=\mathbb Z^d/L$ finite. Normalize the cyclic character to be onto a group of order $m$ by dividing the common gcd. A zero-weight coordinate gives a free cube factor whose unit vector belongs to $L$, so drop it. The case $m=1$ is trivial. Permute coordinates, and **reflect individual coordinates**, to take sorted weights in $[1,\lfloor m/2\rfloor]$. Reflections change the target, so it is essential to test **all fibers**, not just residue zero after this step. They act by a unimodular sign change on differences.

Fix any base point $b$ in a fiber. Reflecting precisely the coordinates in its support maps the differences from $b$ to the binary rows $x\mathbin{\mathrm{xor}} b$. Any nonsingular $d$-row choice has determinant divisible by $|G|$ and of magnitude at most $B_d=\lfloor (d+1)^{(d+1)/2}/2^d\rfloor$ by bordering to a sign matrix and applying Hadamard. The bounds for $d=5,6,7,8$ are $6,14,32,76$; for smaller $d$ they are below four.

For a noncyclic quotient some prime $p$ has mod-$p$ rank at most $d-2$. Since $G$ surjects onto the cyclic group of order $m$, its order is divisible by $mp$ if $p\mid m$, and by $mp^2$ otherwise. Indeed the $p$-primary component has a second nontrivial elementary divisor in addition to one covering the $p$-part of the image. So $m\le B_d/2$ and we need only primes satisfying that sharper divisibility bound. Full rational rank is tested **exactly** at prime 211, larger than every possible minor of full size.

## Exhaustion

Enumerate every primitive nondecreasing list with surviving parameters. For every residue fiber of size at least $d+1$, form the reflected rows above. Check for a prime rank defect, then test full rank only for those passing. No fiber passed both.

| dimension | weight lists | large enough fibers | passed prime defect | also full rank |
|---:|---:|---:|---:|---:|
|5|1|2|0|0|
|6|34|176|70|0|
|7|6,379|65,263|53,663|0|
|8|4,684,766|51,726,420|49,006,259|0|

Reproducible C++17 computation below. The three counters in each printed line are cumulative within one dimension. Run separately with argument pairs (5,6), (6,14), (7,32), (8,76); a counterexample would print HIT and terminate. The variable named full counts candidates **sent to** the full rank check, not those passing it.

```cpp
#include<bits/stdc++.h>
using namespace std;
int n,m,B,a[12],cnt[110],g[110][600],sum0[600],w[12],sp[12],np;
long long lists,tests,full;
int rankp(int *v,int s,int p){
 int M[12][12]={},r=0;
 for(int i=1;i<s;i++){int Y=v[0]^v[i],x[12];for(int j=0;j<n;j++)x[j]=Y>>j&1;
 for(int j=0;j<n;j++)if(x[j]){if(M[j][j]){int c=x[j];for(int l=j;l<n;l++)x[l]=(x[l]+p*p-c*M[j][l])%p;}
 else{int y=1;while((x[j]*y)%p!=1)y++;for(int l=j;l<n;l++)M[j][l]=x[l]*y%p;r++;break;}}
 if(r==n)return n;}
 return r;
}
int rk2(int *v,int s){int M[12]={},r=0;for(int i=1;i<s;i++){
 int b=v[i]^v[0];while(b){int k=__builtin_ctz(b);if(M[k])b^=M[k];else {M[k]=b;r++;break;}}
 if(r>=n-1)return r;}return r;}
void leaf(){
 int h=m;for(int j=0;j<n;j++)h=gcd(h,a[j]);if(h!=1)return;
 lists++;memset(cnt,0,sizeof(cnt));g[0][cnt[0]++]=0;
 for(int i=0;i<n;i++)for(int j=0;j<(1<<i);j++){int t=sum0[j]+a[i];if(t>=m)t-=m;int b=j+(1<<i);sum0[b]=t;g[t][cnt[t]++]=b;}
 for(int t=0;t<m;t++)if(cnt[t]>n){tests++;
 bool cand=false;for(int i=0;i<np;i++){int p=sp[i];if((p==2?rk2(g[t],cnt[t]):rankp(g[t],cnt[t],p))<=n-2){cand=1;break;}}
 if(cand){full++;if(rankp(g[t],cnt[t],211)==n){cout<<"HIT "<<n<<" "<<m<<" "<<t<<" ";for(int j=0;j<n;j++)cout<<a[j]<<" ";cout<<endl;exit(0);}}
 }}
void go(int i,int lo){if(i==n){leaf();return;}for(int x=lo;x<=m/2;x++){a[i]=x;go(i+1,x);}}
int main(int argc,char**argv){n=atoi(argv[1]);B=atoi(argv[2]);for(m=2;m<=B/2;m++){
 np=0;for(int p:{2,3,5,7,11,13})if(m*p*(m%p? p:1)<=B)sp[np++]=p;
 if(np==0)continue;go(0,1);cout<<m<<" "<<lists<<" "<<tests<<" "<<full<<endl;}}

```
