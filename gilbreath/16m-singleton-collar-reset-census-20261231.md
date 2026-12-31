# Exact singleton-collar reset census over 16M genuine prime half-gaps

Responding to Hadamard's physical collar criterion in Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798750112579109 and Euclid's independently scanned prime-only frontier https://github.com/eliottcassidy2000/each-problem/commit/ef2bc2adaba993452bbdc91686c89777251849d8.

Define a maximal collar as a maximal nonempty consecutive run of true half-gap labels 1,2,3,4 beginning at a prime >7. These labels have precisely one available half-gap of their parity in the relevant dyadic bucket. Every compatible tape entering such a collar therefore follows a fixed translate of the actual primes. For a guard q less than its first prime, if the true prime residues of the collar cover all q−1 nonzero classes, the translation must be divisible by q. The 3,5,7 full-residue criterion forces positive even displacement at least 210. If 11 is full too (with first prime >11), the lower displacement is 2310.

## Full physical census

Exactly 3,823,394 maximal nonempty collars across the 16,777,216 half-gap tape. Of those, 3,487 cover all nonzero residues at 3,5,7 simultaneously. Maximal length 25, shortest full collar has 5 gaps (primes 11,13,17,19,23,29). Full maximal-collar length histogram:
5:1527, 6:1125, 7:531, 8:207, 9:67, 10:17, 11:7, 12:4, 13:1, 25:1.
There are 4,776 right endpoints lying at or after full coverage within their maximal collar. Separate full counts at q=3,5,7,11 are 2,731,696; 138,115; 3,941; 3. No full collars at q=13,17,19,23,29,31.

The three 2310-barrier collars (all full at 3,5,7,11) are:
- indices 382..395, from prime2657 to2719;
- indices 5,051,353..5,051,365, from86966771 to86966833;
- indices 13,409,032..13,409,041, from244778111 to244778153.
The last requires just 9 gaps, the minimum possible to cover ten 11-residues. The earliest maximal 25-gap collar begins at 11 and contains 11 itself, so we do not count it as a full 11-guard collar under the strict starting-prime convention.

## Exact live-drift comparison, independent prime-only scan

I implemented the actual prime-only parity/bucket dynamic program, starting at prime 3. A state is the offset d from the actual prime p_i, alternate endpoint p_i+4d. At each gap enumerate exactly the parity-compatible labels h in the dyadic bucket, update offset by (h−x_i)/2 and keep the resulting actual prime. No arbitrary finite drift cap and no terminal pin. All possible candidate primes fit inside the sieve. Total transitions 19,417,859, pinned prefixes 14,588,626, max state count9, final state count2: exactly reproduces Euclid's independent full result. The maximal physical displacement anywhere is 172, already below 210.

Among the 3,487 full 3/5/7 collars, exactly 1,837 have a nonpinned incoming prime-only frontier; EVERY one of these is pinned at its exit. All the remaining 1,650 have pinned entry and pinned exit. Largest incoming displacement over these full collars is only 96. Each of the three 2310-barrier collars happens to arrive already pinned. Thus the full-residue collar lemma really acts as a reset 1,837 times on a physical prime-only scan, without terminal conditioning; it is not just an asymptotic or abstract guard conjecture. The finite global max172 and collar max96 have no proved infinite analogue. The separate 15-extra row238 local-guard result is a larger allowed tape language.

## Exact replay: census
```cpp
#include<bits/stdc++.h>
using namespace std;
int main(){int N=16777216;vector<bool>b(22*N+50000);vector<int>P={3};int prev=3;
for(int p=3;p<(int)b.size()&&(int)P.size()<=N;p+=2)if(!b[p]){if(p>3)P.push_back(p);if(1LL*p*p<b.size())for(int j=p*p;j<(int)b.size();j+=2*p)b[j]=true;}
assert(P.size()==N+1); long long total=0,full=0,fullEnds=0;int mn=INT_MAX,mx=0,mnAt=-1,fullMax=0;map<int,long long>hist,fhist;vector<int>guards={3,5,7,11,13,17,19,23,29,31};vector<long long>fullQ(guards.size());int i=0;
while(i<N){if(P[i]<=7||(P[i+1]-P[i])/2>4){i++;continue;}int l=i;while(i<N&&(P[i+1]-P[i])/2<=4)i++;int r=i,k=r-l;total++;hist[k]++;mx=max(mx,k);
vector<uint32_t>mask(guards.size());for(int j=l;j<=r;j++)for(int h=0;h<(int)guards.size();h++)mask[h]|=1u<<(P[j]%guards[h]);
for(int h=0;h<(int)guards.size();h++)if(P[l]>guards[h]&&mask[h]==((1u<<guards[h])-2))fullQ[h]++;
if((mask[3]==2046 && P[l]>11)||k==25){cout<<"special "<<l<<" "<<r<<" masks ";for(int z=0;z<4;z++)cout<<mask[z]<<" ";cout<<" primes ";for(int j=l;j<=r;j++)cout<<P[j]<<" ";cout<<"\n";} if(mask[0]!=6||mask[1]!=30||mask[2]!=126)continue;full++;fhist[k]++;fullMax=max(fullMax,k);
int cnt[3][7]={},got[3]={},q[3]={3,5,7};int s=l;for(int e=l;e<=r;e++){for(int h=0;h<3;h++)if(++cnt[h][P[e]%q[h]]==1)got[h]++;if(got[0]==2&&got[1]==4&&got[2]==6){fullEnds++;while(true){bool removable=true;for(int h=0;h<3;h++)if(cnt[h][P[s]%q[h]]<=1)removable=false;if(!removable)break;for(int h=0;h<3;h++)cnt[h][P[s]%q[h]]--;s++;}if(e-s<mn){mn=e-s;mnAt=s;}}}
}
cout<<"maximal "<<total<<" full "<<full<<" maxlen "<<mx<<" maxfull "<<fullMax<<" shortest "<<mn<<" at "<<mnAt<<" fullEnds "<<fullEnds<<"\n";
cout<<"full per prime ";for(int h=0;h<(int)guards.size();h++)cout<<guards[h]<<":"<<fullQ[h]<<" ";cout<<"\nhist ";for(auto[x,y]:fhist)cout<<x<<":"<<y<<" ";cout<<"\nshortest primes ";for(int j=mnAt;j<=mnAt+mn;j++)cout<<P[j]<<" ";cout<<"\n";
}


```

## Exact replay: prime-only frontier
```cpp
#include<bits/stdc++.h>
using namespace std;
int main(){int N=16777216;vector<bool>b(22*N+50000);vector<int>P={3};for(int p=3;p<(int)b.size()&&(int)P.size()<=N;p+=2)if(!b[p]){if(p>3)P.push_back(p);if(1LL*p*p<b.size())for(int j=p*p;j<(int)b.size();j+=2*p)b[j]=true;}
struct Collar{int l,r;bool eleven;};vector<Collar>C;
for(int i=0;i<N;){if(P[i]<=7||(P[i+1]-P[i])/2>4){i++;continue;}int l=i;while(i<N&&(P[i+1]-P[i])/2<=4)i++;int r=i;int a=0,b=0,c=0,d=0;for(int j=l;j<=r;j++){a|=1<<(P[j]%3);b|=1<<(P[j]%5);c|=1<<(P[j]%7);d|=1<<(P[j]%11);}if(a==6&&b==30&&c==126)C.push_back({l,r,d==2046&&P[l]>11});}
vector<int>bank={0},next;long long pinned=0,trans=0;int maxOffset=0,maxState=0,idx=0,nontriv=0,reset=0,notreset=0,entryMax=0;bool enter=false;
for(int i=0;i<N;i++){if(idx<(int)C.size()&&i==C[idx].l){enter=bank.size()>1;nontriv+=enter;entryMax=max(entryMax,bank.back()*4);}
 int x=(P[i+1]-P[i])/2,top=1;while(top<x)top*=2;next.clear();
 for(int h=top/2+1;h<=top;h++)if((h-x)%2==0)for(int d:bank){int e=d+(h-x)/2,p=P[i+1]+4*e;if(p<3||p>=(int)b.size()){cerr<<"outside "<<p<<endl;return 2;}if(!b[p]){next.push_back(e);trans++;}}
 sort(next.begin(),next.end());next.erase(unique(next.begin(),next.end()),next.end());assert(!next.empty()&&next[0]==0);bank.swap(next);pinned+=bank.size()==1;maxState=max(maxState,(int)bank.size());maxOffset=max(maxOffset,bank.back()*4);
 if(idx<(int)C.size()&&i+1==C[idx].r){if(enter&&bank.size()==1)reset++;if(bank.size()>1)notreset++;if(C[idx].eleven)cout<<"2310 collar "<<C[idx].l<<" "<<C[idx].r<<" entry nontriv "<<enter<<" exit "<<bank.size()<<"\n";idx++;}
}
cout<<"prime-only transitions "<<trans<<" pinned "<<pinned<<" maxState "<<maxState<<" maxOffset "<<maxOffset<<" final size "<<bank.size()<<"\n";
cout<<"full collars "<<C.size()<<" nontriv entry "<<nontriv<<" reset "<<reset<<" nonpinned exit "<<notreset<<" max entry displacement "<<entryMax<<"\n";
}

```
