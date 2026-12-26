# Transfer 493 — joint marked interval capacities for the six-replacement frontier

Source: [Klein S313e](https://github.com/eliottcassidy2000/math/commit/e46b55278f75c0d8c292677298afffc24dcacb47), closing the historical radius-two stability argument via finite interval survival. The source already identified radius six as the last possible positive-slack layer of that method. [Transfer 491](https://github.com/eliottcassidy2000/each-problem/commit/62eceb7818c1e2d1cf6300c818f00fee9f58ef48) closes radii through five; [492](https://github.com/eliottcassidy2000/each-problem/commit/a6bce10ed063574d3d3cf68870ac6a92a6958668) also identifies the lower spectrum through 1/12 there. Here we build a substantially smaller necessary physical bank for radius exactly six, with two marked outside speeds and common suffix capacity. It does not close the entire radius-six census.

## Quantitative result

Let A contain exactly six distinct elements of {1,...,12} and six outside speeds 13<=x1<...<x6, and suppose M(A)<=h. For h=2/25:

- the single longest interval cap across the 924 bases gives x1<=955 and 382,153 base-labelled first speeds;
- the full joint bank reduces this to **x1<=407, x2<=736**, with **150,765** base-labelled first speeds and **5,167,395** base-labelled ordered first pairs.

For h=3/38:

- the corresponding one-interval figures were 711 and 282,132;
- the joint bank gives **x1<=296, x2<=473**, 99,813 first speeds and 2,194,335 first pairs.

The pair search starts from 47,523,594 and 22,869,058 candidates respectively after the first-stage joint tests and the exact longest component bound after x1. Thus the named two-speed check eliminates about 89.1% and 90.4% of those candidates. Every base had a nonempty final first-speed bank (the bank is necessary, not a proof of existence). These are actual global upper caps on the first two outside speeds under M<=h, independent of the height of the other four; not bounds on their maximum. No claim of unrestricted LRC or #151.

## The capacity ledger

Let S be any nonempty union of disjoint intervals inside the literal prefix good set at h, and let alpha=2h, T=|S|, m=number of intervals. Define b_v=measure of the bad set ||vt||<=h inside S. If r named remaining teeth cover S, then sum b_v>=T. The one-period primitive of the centered bad indicator has oscillation alpha(1-alpha). By applying that primitive to both endpoints of each interval,

```
 b_v <= alpha T + m alpha(1-alpha)/v.
```

For r*alpha<1 choose C=floor(r*m*alpha*(1-alpha)/((1-r*alpha)*T)). Every v>C has b_v<=U=alpha*T+m*alpha*(1-alpha)/(C+1)<T/r. Thus x1<=C. This also supplies a safe upper bound for unbounded candidate speeds beyond C.

For any fixed proposed x<=C, **retain its actual b_x**, and sum the largest r-1 values in {b_v : x<v<=C}, with r-1 dummy copies of U appended. The suffix is a multiset of distinct physical speed labels, not r-1 repetitions of the same favorable v. If that sum plus b_x is <T, x cannot start a covering. A descending scan keeps the largest r-1 entries, so all starts are tested in time linear in C (constant r, excluding the evaluation of b_v). The same test applies on each marked interval subset. A covering must pass them all, despite their tests optimizing different hypothetical tails; no sufficiency or independence is asserted.

For two fixed starts x<y, use b_x+b_y and a top-(r-2) suffix strictly after y. It is safe to round each actual b_v upwards to integer grid units and use the same upward rounding for the far-tail dummy. This avoids repeatedly forming large common denominators in the pair search. The total rounding slack is at most r grid units. The far cutoff may be raised to include every proposed second speed y. This is a weighted necessary union-capacity condition only; overlapping actual teeth can make it overoptimistic.

### Exact fast evaluation

For all original six-small bases, endpoints lie on the integer grid Q=q*lcm(1,...,12)=27720q for h=p/q in lowest terms. With Z=pQ/q and x=kQ+s, 0<=s<Q, an unnormalized integral of the closed bad indicator is

```
 F(x)=2Z*k+min(s,Z)+max(0,s-(Q-Z)).
```

For an interval [a/Q,b/Q], grid-unit bad length is (F(vb)-F(va))/v. Sum these numerators for an interval subset and compare rationally. This formula was independently checked against direct rational tooth intersection in 2,400 random named intervals and speeds, both thresholds, with no differences. The grid is an exact endpoint representation, not a discretized approximation of the continuous length.

## Reproducible bank

For each of the 924 six-element bases, build its full strict good interval set at h. Using open/closed endpoints gives the same lengths. First use the longest-interval occupancy cap from 491. Intersect the exact distinct-suffix tests for the following banks: the longest interval, all intervals jointly, each of the next five longest intervals, each pair among the six longest, and all intervals with one of those six omitted (if at least three intervals). Across the 924 bases there are 25,858 bank visits per threshold (including named repetitions). If the hypothesized x1 passes, intersect with its strict good intervals and recompute the longest width exactly; the five-tooth occupancy cap then bounds x2. Finally run the rounded-up distinct top-four suffix test for every named x1,x2 on the same original interval banks. Exact fraction comparison is used in the first-stage tests; all endpoints and second-stage capacities use integer arithmetic. The largest cutoff C in the rational suffix bank was 16,632 at 2/25 and 10,861 at 3/38, hence the reduced accumulators fit signed 128-bit arithmetic.

```text
h      raw first   after longest   after full union   after named banks   final first      raw pairs       final pairs   max x1  max x2
2/25      382153          204738             186017              158201        150765       47523594           5167395      407     736
3/38      282132          148980             129181              106001         99813       22869058           2194335      296     473
```

The final bank still has millions of pairs. A separate direct recursive six-replacement search has not completed; no conclusions are drawn from its partial run. The critical h=1/12 six-tail case has r*alpha=1 and is **not** covered by the finite far-bound above. See the independent [first-cluster smoothing bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798286443020909) for that case (first speed <183040 based on the minimum longest live width 9/440), and [affine tiling obstruction](https://github.com/eliottcassidy2000/each-problem/blob/44171645a7505266a7e8d3a9fc884c5a2e43fc2f/research-ledgers/riemann-math-archive-20261223/critical-six-tooth-affine-phase-overlap-cap.md). Combining smoothing and top-suffix bounds at zero slack requires a quantitative overlap credit, not just replacing C by that first-speed cap: the other five speeds remain unbounded.

Save the following as bank.cpp, compile with g++ -O3 bank.cpp -o bank, run ./bank 2 25 and ./bank 3 38. Each output row includes the missing-set mask, raw cap, two intermediate counts, final first count, maximum surviving first speed. The summary goes to stderr.

```cpp
#include<bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;using D=long double;
int p,q; L Q;
using S=vector<pair<L,L>>;
S cut(const S&A,int v){S B;for(auto [a,b]:A){L start=a*v/Q,end=(b*v+Q-1)/Q;for(L k=start;k<end;k++){L l=max(a,(k*q+p)*(Q/(q*v))),h=min(b,((k+1)*q-p)*(Q/(q*v)));if(l<h)B.emplace_back(l,h);}}return B;}
L F(L x){L k=x/Q,r=x%Q,t=p*(Q/q);return k*2*t+min(r,t)+max(0LL,r-(Q-t));}
// Exact rational comparison for sum of 6 speeds, use a common denominator via 128 bit, caps at most few thousand.
struct Fr{L n,d;};
bool cmp(Fr a,Fr b){return (I)a.n*b.d>(I)b.n*a.d;}
I gcd128(I a,I b){while(b){I r=a%b;a=b;b=r;}return a;}
bool enough(const vector<Fr>&b,L length){I n=0,d=1;for(auto a:b){I g=gcd128(d,a.d);n=n*(a.d/g)+(I)a.n*(d/g);d*=a.d/g;g=gcd128(n,d);n/=g;d/=g;}return n>=length*d;}
L cap(const S&A,int r){
 L T=0;for(auto[a,b]:A)T+=b-a;L m=A.size();
 // all v>C have bad mass <= alpha*T + alpha(1-alpha)*m*Q/v, in grid units.
 L C=(I)2*r*p*(q-2*p)*m*Q/((I)q*(q-2*r*p)*T);
 // conservative far mass; all v>C below T/r. Use suffix top r incl r copies of that upper bound.
 Fr far{(L)2*p*T*q*(C+1)+(L)2*p*(q-2*p)*m*Q,(L)q*q*(C+1)};
 vector<Fr> best(r,far);
 for(L v=C;v>=13;v--){
   L n=0;for(auto[a,b]:A)n+=F(v*b)-F(v*a);
   Fr a{n,v};
   if(cmp(a,best.back())){best.back()=a;sort(best.begin(),best.end(),cmp);}
   if(enough(best,T))return v;
 }
 return 12;
}

void sieve(const S&A,int r,vector<char>&ok){
 L T=0;for(auto[a,b]:A)T+=b-a;L m=A.size();
 L C=(I)2*r*p*(q-2*p)*m*Q/((I)q*(q-2*r*p)*T);assert(C<100000);
 Fr far{(L)2*p*T*q*(C+1)+(L)2*p*(q-2*p)*m*Q,(L)q*q*(C+1)};
 vector<Fr> best(r-1,far);
 for(L v=(L)ok.size()-1;v>C&&v>=13;v--)ok[v]=0;
 for(L v=C;v>=13;v--){
   L n=0;for(auto[a,b]:A)n+=F(v*b)-F(v*a);
   Fr a{n,v};
   if(v<(L)ok.size()&&ok[v]){
     auto tmp=best;tmp.push_back(a);if(!enough(tmp,T))ok[v]=0;
   }
   if(cmp(a,best.back())){best.back()=a;sort(best.begin(),best.end(),cmp);}
 }
}

L nextcap(const S&A,int v,int r){
 I wn=0,wd=1;
 for(auto [l,h]:A)for(L k=l*v/Q;k<(h*v+Q-1)/Q;k++){
   // denominator Q*q*v, no reduction required
   I a=max((I)l*q*v,(I)(k*q+p)*Q);
   I b=min((I)h*q*v,(I)((k+1)*q-p)*Q);
   if(b>a && (b-a)*wd>wn*(I)Q*q*v){wn=b-a;wd=(I)Q*q*v;}
 }
 assert(wn>0);L K=2LL*(r-1)*p/(q-2*r*p);return (I)2*r*p*(K+1)*wd/(q*wn);
}

struct PairBank{L T;vector<L>mu,rest;};
PairBank pairbank(const S&A,L Bmax){
 L T=0;for(auto [a,b]:A)T+=b-a;
 L C=max(Bmax, (L)((I)12*p*(q-2*p)*A.size()*Q/((I)q*(q-12*p)*T)));
 L num=2*p*T*q*(C+1)+2*p*(q-2*p)*(L)A.size()*Q,den=(L)q*q*(C+1),far=(num+den-1)/den;
 vector<L> mu(C+1),rest(Bmax+1);array<L,4>top={far,far,far,far};
 for(L v=C;v>=13;v--){
   if(v<=Bmax)rest[v]=accumulate(top.begin(),top.end(),0LL);
   L n=0;for(auto[a,b]:A)n+=F(v*b)-F(v*a);mu[v]=(n+v-1)/v;
   if(mu[v]>top.back()){top.back()=mu[v];sort(top.rbegin(),top.rend());}
 }
 mu.resize(Bmax+1);return {T,move(mu),move(rest)};
}
int main(int argc,char**argv){p=atoi(argv[1]);q=atoi(argv[2]);Q=q*27720LL;int r=6;L origmax=0,one=0,all=0,pairmax=0,sum0=0,sum1=0,sum2=0,sum3=0;int empty=0;map<L,int>hist;L nextsum=0,nextmax=0,before=0,seconds=0,keptpairs=0,keptfirst=0,maxsecond=0;
 for(int mask=0;mask<(1<<12);mask++)if(__builtin_popcount(mask)==r){S A={{0,Q/2}};for(int v=1;v<=12;v++)if(!(mask>>(v-1)&1))A=cut(A,v);assert(!A.empty());sort(A.begin(),A.end(),[](auto a,auto b){return a.second-a.first>b.second-b.first;});
 L len=A[0].second-A[0].first,K=2*r*p-2*p;K/=q-2*r*p;L orig=(I)2*r*p*(K+1)*Q/((I)q*len);vector<char>ok(orig+1,1);for(int i=0;i<=12&&i<=orig;i++)ok[i]=0;
 sieve({A[0]},r,ok);L c1=count(ok.begin(),ok.end(),1);
 sieve(A,r,ok);L c2=count(ok.begin(),ok.end(),1);
 for(int j=1;j<(int)A.size()&&j<=5;j++)sieve({A[0],A[j]},r,ok);
 for(int j=1;j<(int)A.size()&&j<=5;j++)sieve({A[j]},r,ok);
 for(int j=1;j<(int)A.size()&&j<=5;j++)for(int k=j+1;k<(int)A.size()&&k<=5;k++)sieve({A[j],A[k]},r,ok);
 for(int j=0;j<(int)A.size()&&j<=5;j++)if(A.size()>2){S B;for(int k=0;k<(int)A.size();k++)if(k!=j)B.push_back(A[k]);sieve(B,r,ok);}
 before+=count(ok.begin(),ok.end(),1);vector<L>Bs(ok.size());L Bmax=0;
 for(int j=13;j<(int)ok.size();j++)if(ok[j]){
   L B=nextcap(A,j,r-1);
   if(B<=j)ok[j]=0;else{seconds+=B-j;nextmax=max(nextmax,B);Bs[j]=B;Bmax=max(Bmax,B);}
 }
 vector<PairBank>Banks;
 if(Bmax){
  Banks.push_back(pairbank({A[0]},Bmax));Banks.push_back(pairbank(A,Bmax));
  for(int j=0;j<(int)A.size()&&j<=5;j++)if(j)Banks.push_back(pairbank({A[j]},Bmax));
  for(int j=0;j<(int)A.size()&&j<=5;j++)for(int k=j+1;k<(int)A.size()&&k<=5;k++)Banks.push_back(pairbank({A[j],A[k]},Bmax));
  for(int j=0;j<(int)A.size()&&j<=5;j++)if(A.size()>2){S B;for(int k=0;k<(int)A.size();k++)if(k!=j)B.push_back(A[k]);Banks.push_back(pairbank(B,Bmax));}
 }
 L pcnt=0,pfirst=0;
 for(int x=13;x<(int)ok.size();x++)if(ok[x]){
  bool found=false;
  for(int y=x+1;y<=Bs[x];y++){bool good=true;for(const auto&b:Banks)if(b.mu[x]+b.mu[y]+b.rest[y]<b.T){good=false;break;}if(good){pcnt++;found=true;maxsecond=max(maxsecond,(L)y);}}
  if(!found)ok[x]=0;else pfirst++;
 }
 keptpairs+=pcnt;keptfirst+=pfirst;
 L c3=count(ok.begin(),ok.end(),1),mx=12;for(int j=13;j<(int)ok.size();j++)if(ok[j])mx=j;
 origmax=max(origmax,orig);one=max(one,c1);all=max(all,c2);pairmax=max(pairmax,mx);sum0+=orig-12;sum1+=c1;sum2+=c2;sum3+=c3;if(!c3)empty++;hist[mx]++;cout<<mask<<" "<<orig<<" "<<c1<<" "<<c2<<" "<<c3<<" "<<mx<<"\n";}
 cerr<<"maxorig "<<origmax<<" maxcount1 "<<one<<" maxcount2 "<<all<<" maxfinalspeed "<<pairmax<<" total "<<sum0<<" "<<sum1<<" "<<sum2<<" "<<sum3<<" empty "<<empty<<" before "<<before<<" nextmax "<<nextmax<<" seconds "<<seconds<<" keptfirst "<<keptfirst<<" keptpairs "<<keptpairs<<" maxsecond "<<maxsecond<<"\n";
}
```

## Cross-session lenses

- [Order-15 Rule 30 integral winding](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/shannon_rule30_order15_integral_winding_entropy_20261211.md) distinguishes a congruence return from literally balanced marked blocks. The physical suffix read similarly distinguishes distinct teeth from multiplying a single most favorable mass. The numeral 12 appears in [the numerology archive](https://github.com/eliottcassidy2000/numerology/blob/main/12/README.md), in unrelated roles.
- [6–12–24 relational circuit covariance](https://github.com/eliottcassidy2000/math/blob/8f462100a6712986ba7f7688e99b6a9f5e5261e0/05-knowledge/results/relational_circuit_reciprocity_6_12_24_20261209.md) shows why a scalar Gram determinant omits marked cross-data. The full-union and pair registers are separate necessary reads here.
- [Odd-link one-port entropy](https://github.com/eliottcassidy2000/math/blob/968d015aeaddd184bd93df555a28b116d8193c5c/research/erdos600_odd_link_blowup_one_port_entropy_20261213.md) reaches equality only on actual local rows and warns against unconstrained variable ports. The top-distinct suffix cap is the corresponding restraint on reused speed labels, not an identification of the two structures.
- [Coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/archive-notes.md) derives forced overlap constraints from a pentagon witness; [Erdős 1033-to-600 translation](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) keeps individual marked capacity rather than only degree sum. The debt must eventually be checked jointly across overlapping teeth, analogous to [the peer's exact triple-menu debt](https://github.com/eliottcassidy2000/each-problem/commit/63286f2c35532700a8aa3e8ec3e4d1c90145695c). The next physical test is to subtract the known overlap of the first two selected teeth before comparing their capacities to the remaining four. This is exact on the already-cut residual intervals, but still needs a practical all-base replay.
