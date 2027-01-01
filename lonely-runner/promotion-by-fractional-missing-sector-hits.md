# Two and three unbounded offsets: promotion by fractional missing-sector hits

For $t$ uniform on $[0,1)$ an offset $v$ sees the sector $\lfloor7\{vt\}\rfloor$. Let $S(E)$ be the probability that the offsets in $E$, including the anchor zero, see all seven sectors.

**Theorem (finite certificate with unbounded coordinates).** In each row of the table, take **either two or three** distinct integer offsets greater than $B$, with no upper bound. Use zero and any $k-1-r$ distinct positive integers through $B$ for the rest, where $r$ is the number of offsets above $B$. Then $S(E)$ is strictly below the stated cap.

| $k$ | $B$ | cap |
|---:|---:|---:|
|8|16|2243/5880|
|9|15|1979/4004|
|10|13|55/91|

There is no primitivity, separation or independence hypothesis. Together with the [one-outsider proof](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9), this handles one through three offsets above the indicated ceilings. This is the anchored sector statistic, **not** a bound on the largest circular gap or a proof of the Lonely Runner conjecture.

## Why a single-speed calculation can see multiple resonant outsiders

Fix the current core $F$ and the number $r$ of outsiders still needed. At time $t$, let $J$ be the set of missing labels and $j=|J|$. For one proposed outsider $w$ define the score
$$
D_{F,r}(w)=\Pr(j=0)+\int_{1\le j\le r}\frac rj\,1_{\{\lfloor7\{wt\}\rfloor\in J\}}\,dt.
$$
This is a charge, not a probability. In a successful completion each missing label receives at least one hit, so
$$S(F\cup W)\le \frac1r\sum_{w\in W}D_{F,r}(w).$$
The statement is pointwise before integrating: repeated hits may only overpay. In particular, if the cap fails, **some actual member of $W$ has score at least the cap**. Promote just that member to the core, recompute the missing sets and decrease $r$ by one. The promoted outsider need not be the smallest. The remaining outsiders still range above the *original* ceiling, excluding names already in the core. At $r=1$ the score is exact.

This avoids enumerating pairs or triples up to even the first threshold. It is essential to recompute. For instance with positive core $3,6,9,12,15$ and $r=2$, the single score at 18 is $11/21$, above the eight-set cap. Direct verification: cut at all $h/(7v)$ for these six speeds and sum cell widths times the displayed charge. No second speed completes a violation.

## Finite test for promotion

Put $T=\Pr(j=0)+(r/7)\Pr(1\le j\le r)$. For each missing label $l$ coalesce neighboring cells with that label missing and the same nonzero weight $h=r/j$ on $1\le j\le r$. Write $(a,b,l,h)$ for a coalesced run. For $0\le z\le1$ let
$$P_l(z)=\min(1/7,\max(0,z-l/7))-z/7.$$
It is periodic with oscillation $6/49$. Integrating the centered sector indicator gives
$$D_{F,r}(w)=T+\frac1w\sum h[P_l(\{wb\})-P_l(\{wa\})].$$
Hence for cap $V>T$, test only $B<w\le\lfloor6\sum h/[49(V-T)]\rfloor$. The proof would stop if $T\ge V$; the exact replay shows this never occurs at any visited node. In contrast at $k=8,r=4$, even a core with three distinct nonzero labels often enough can exhaust this estimate: the same argument is not an automatic induction on the number of outsiders.

## Reproduction

Below are $k$, initial $r$, current $r$, number of visited nodes (ordered promotion histories), scored integer offsets, promotions or terminal failures, largest promoted offset, largest cutoff, and count of failures of $T<V$. The 2,934,509 scores leave no terminal failure; 3,159 promotions suffice.

~~~text
8 2 2 4368 231176 3 24 166 0
8 2 1 3 56 0 0 45 0
8 3 3 1820 666959 1361 52 894 0
8 3 2 1361 112312 10 24 186 0
8 3 1 10 235 0 0 60 0
9 2 2 5005 345093 14 20 162 0
9 2 1 14 283 0 0 45 0
9 3 3 3003 959233 1336 30 670 0
9 3 2 1336 126870 28 24 181 0
9 3 1 28 782 0 0 77 0
10 2 2 1716 109474 5 14 145 0
10 2 1 5 108 0 0 39 0
10 3 3 1716 346378 397 24 383 0
10 3 2 397 35449 5 18 164 0
10 3 1 5 101 0 0 37 0
~~~

The code uses $D=7\operatorname{lcm}(F\setminus\{0\})$, integer weights $6h$ and denominator $42D$ for $T$. The primitive is stored in units of $1/(7D)$, so the exact score numerator is on denominator $42Dw$. Run off the following C++17 with assertions enabled. Every visited speed is at most 52, and even the more generous checked caps of $10^{15}$ for $D$ and $10^6$ for tested speeds keep the products within signed 128-bit range. No floating-point comparisons are used.

~~~cpp
#include<bits/stdc++.h>
using namespace std;
using I=__int128_t;
struct Run{I a,b;int j;I h;};
int B,N,H;
long long nodes[4],hits[4],lastw[4],check[4],maxM[4],badinf[4];
void solve(vector<int> v,int r){
 nodes[r]++;
 I D=1;
 for(int i:v){D=D*i/gcd((long long)D,i);assert(D<=(I)1000000000000000LL);}
 D*=7;
 assert(D<=(I)1000000000000000LL);
 constexpr int W=6;
 I den=D*7*W;
    vector<I> cut={0,D};vector<int> speeds;
    for(int i:v){
      speeds.push_back(i);
      for(I t=D/(7*i);t<D;t+=D/(7*i))cut.push_back(t);
    }
    sort(cut.begin(),cut.end());cut.erase(unique(cut.begin(),cut.end()),cut.end());
    vector<Run> runs;
    int last[7];fill(last,last+7,-1);
    I T=0,cost=0;
    for(int p=1;p<(int)cut.size();p++){
      I a=cut[p-1], b=cut[p];int z=126;
      for(int i:speeds) z&=~(1<<(((a+b)*7*i/(2*D))%7));
      int j=__builtin_popcount(z);
      if(!j)T+=(b-a)*W*7;
      if(j==0||j>r)continue;
      T+=(b-a)*W*r;
      for(int l=1;l<=6;l++)if(z>>l&1){
        I h=W*r/j;
        int u=last[l];
        if(u>=0 && runs[u].b==a && runs[u].h==h)runs[u].b=b;
        else{last[l]=runs.size();runs.push_back({a,b,l,h});cost+=h;}
      }
    }

    if(T*H>=den*N){badinf[r]++;return;}
    I M=6*cost*(D/7)*H/(den*N-T*H);
    assert(M<1000000);
    maxM[r]=max(maxM[r],(long long)M);
    auto P=[&](int j,I x){return 7*clamp<I>(x-j*(D/7),0,D/7)-x;};
    for(I w=B+1;w<=M;w++)if(find(v.begin(),v.end(),w)==v.end()){
      I S=w*T; check[r]++;
      for(auto [a,b,j,h]:runs)S+=h*(P(j,w*b%D)-P(j,w*a%D));
      if(S*H>=den*N*w){
       hits[r]++;
       lastw[r]=max(lastw[r],(long long)w);
       if(r>1){auto z=v;z.push_back((int)w);solve(z,r-1);}
       else{for(auto i:v)cerr<<i<<" ";cerr<<"FAIL "<<(long long)w<<endl;}
      }
    }
}
int main(){
for(auto [k,b,n,h]:vector<array<int,4>>{{8,16,2243,5880},{9,15,1979,4004},{10,13,55,91}}){
 B=b;N=n;H=h;
 for(int r0=2;r0<=3;r0++){
 for(int i=1;i<=3;i++)nodes[i]=hits[i]=lastw[i]=check[i]=maxM[i]=badinf[i]=0;
 for(int s=1;s<1<<B;s++)if(__builtin_popcount(s)==k-r0-1){
    vector<int> v;
    for(int i=1;i<=B;i++)if(s>>(i-1)&1)v.push_back(i);
    solve(v,r0);
 }
 for(int r=r0;r>=1;r--)cout<<k<<" "<<r0<<" "<<r<<" "<<nodes[r]<<" "<<check[r]<<" "<<hits[r]<<" "<<lastw[r]<<" "<<maxM[r]<<" "<<badinf[r]<<endl;
 }
}
}
~~~
