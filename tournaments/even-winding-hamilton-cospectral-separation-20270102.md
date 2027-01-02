# Even-circle Hamilton counts distinguish every first homometric pair; exact Walsh onset and new census

Chronological transfer 2569. [Actual S48](https://github.com/eliottcassidy2000/math/commit/efdaa2a1f007f99d4a558bc52a7f2e08cd179640) correctly counts the seven tied diameter edges at the 14-grid and observes that no tournament has an involutory automorphism. Its claimed implication that the Lonely Runner conjecture is therefore impossible to disprove does NOT follow. The [prior necklace and geometric perturbation theorem](https://github.com/eliottcassidy2000/each-problem/commit/c6009182970aa23cf2058e3b13b390ba5bea67aa) realizes each completion on both sides of instantaneous clearance. The [previous S47 spectral classifier](https://github.com/eliottcassidy2000/each-problem/commit/e40d62b2a0aef0942c937e04eb7bbecd70592b5a) gives equal skew spectrum for all words, equal ordinary directed spectrum exactly for equal negacyclic correlations, and six first non-converse collision pairs at m=12. Here we compute the actual **full Hamilton counts**, not just the winner shore, for every pair; and classify exactly where their Hamilton-Walsh polynomials first separate.

## 1. Exact full counts and finite extrema

As in the previous classifier let n=2m, mask bit i=1 iff i->i+m, and all other arcs are clockwise at distance <m. Every Hamilton path can be split after c vertices into two nonempty paths. If E_i(S) counts paths ending at i in S, F_j(T) counts paths starting at j in T, then
H=sum_{|S|=c} sum_{i in S,j in complement S} E_i(S) [i->j] F_j(complement S).
This is exact and avoids a full n×2^n table: build E and F only for subsets of size <=max(c,n-c), with packed row of length |S|. The ordinary recurrences delete the named endpoint. For n<=24 and split 12/12 or 11/13, every endpoint count <=12! <2^32, so unsigned 32-bit arithmetic is exact; products and final sum fit unsigned 128-bit since 24! does. At n=24 the half-split uses exactly 100,663,296 endpoint slots in each table; the 11/13 split uses 133,113,168. The latter on the CONVERSE independently agrees for masks20,66. Cross-checks also match m7 mask0 24,104,937, mask42 24,855,901 and Gauss's m9 mask170 118,566,081,693.

All six first full-adjacency homometric pairs have different full H, not only a different intrinsic winner shore:

| masks | H(first) | H(second) | difference first-second | first differing Walsh degree |
|---|---:|---:|---:|---:|
20,66 |184487910712370985|184487613479109033|297233261952|8
44,72 |185017504258430301|185017131206428765|373052001536|8
84,162 |185421153799497561|185421049835384793|103964112768|8
152,196 |185647870303679169|185647901147910721|-30844231552|12
172,296 |185725806239453157|185725665589534053|140649919104|8
308,364 |185931902890441249|185931909536291105|-6645849856|12

The degree column is separately verified below. Exact exhaustive census of all 94 rotation classes for m=11, and all 102 rotation/converse classes for m=12 (172 rotation classes represented up to reversal), gives:

| n | minimum mask and H | maximum mask and H | distinct H |
|---|---|---|---:|
|22|0, 1307513741617961|682, 1335424844851405|63|
|24|0, 182552344404926453|722, 186128017846667517|102|

Both extrema unique rotation classes (for m12 the max representative is self-converse: its reflection is a rotation; checked below). At n22 and n24 the Hamilton count distinguishes precisely all converse classes in this restricted family. This extends the peer finite census through m10, does NOT prove a global tournament extremum or an all-order Hamilton monotonicity theorem. The finite score-square incentives and H differ.

## 2. Exact first Walsh separation

Write W_l(A)=sum over all orderings of the (l+1)-element set A of the product of l signed consecutive edges. The raw weighted Hamilton polynomial G(t)=sum_pi product_{i=1}^{n-1}(1+t S_pi_i,pi_(i+1)) is even by reversal. Normalize by n!. For an even degree d, group selected edges into nonempty consecutive blocks. An odd-length block cancels by reversing that block, with the other labels fixed. For an even block multiset of lengths l_1,...,l_k summing d, the normalized coefficient contribution equals
(sum over ordered, disjoint A_i with |A_i|=l_i+1 of product W_(l_i)(A_i)) / [(n)_d product_j m_j!],
where m_j is multiplicity of a block length. Indeed there are (n-d)_k/product_j m_j! placements of these block lengths in the permutation, and the distinct-vertex expectation denominator is (n)_(d+k). Equivalently sum over partitions of d/2; each part stands for an even path length.

Compute signed path counts on small subsets by the same endpoint DP with signed arc weights. W_2(A) on a triple is signed integer. The aggregate over triples in a complement is evaluated by inclusion-exclusion of marked vertices, pairs and triples; for larger complements use ordinary subset zeta sums. For example, define W33(S) on a six-set as the sum over its ordered partitions into triples of W2(A)W2(B). Its subset zeta yields the two-disjoint-wedge sum in any complement. For degree 8, analogous W5 and W33 banks produce the five block sums (8),(6,2),(4,4),(4,2,2),(2,2,2,2). For degree10 the seven patterns are (10),(8,2),(6,4),(6,2,2),(4,4,2),(4,2,2,2),(2,2,2,2,2). All arithmetic here is exact integer.

Let N_d be the normalized slice numerator with denominator (n)_d. For each of the six pairs all N2,N4,N6 agree exactly (even individual block sums through degree6 also agree). The N8 differences in the table's order are 135168,135168,45056,0,45056,0. The remaining pairs 152/196 and 308/364 have exactly equal N10, respectively 44234936320 and 45657165824. Nonetheless their coefficient of t^12 in the RAW G(t) differs modulo 65521 by 37224 and 30742. Thus both first differ at degree12, without needing to reconstruct the full integer degree12 coefficient. The prime modulus is merely an exact certificate of unequal integers. Calculation: evaluate weighted Hamilton paths by the split DP at t=1,...,11 modulo65521, t=0 gives 24!, and interpolate the polynomial of degree<=11 in t². Check t=1 agrees with 2^23 H modulo p for each, and the coefficients through degree10 agree with (24-d)! N_d modulo p. This is exact modular arithmetic, not an estimate of an unevaluated tail.

Raw modular values:
```
152 13109 16703 60920 16865 28106 61876 49343 31019 62896 2148 31540
196 32079 9536 31865 21956 48118 50238 57433 24699 64724 28664 36510
308 32837 23126 44457 1564 28933 9773 47058 30704 39552 42138 1810
364 6510 60940 10359 41273 64356 48834 59803 51824 794 40811 35318
```
Exact block-sum replay:
```
20 W2=528 P4=-72832 Q22=344128 N4=99232 P6=9963648 Q42=-37179648 R222=230160384 N6=11144064
66 W2=528 P4=-72832 Q22=344128 N4=99232 P6=9963648 Q42=-37179648 R222=230160384 N6=11144064
44 W2=528 P4=-73472 Q22=346688 N4=99872 P6=10057088 Q42=-37703168 R222=234338304 N6=11410304
72 W2=528 P4=-73472 Q22=346688 N4=99872 P6=10057088 Q42=-37703168 R222=234338304 N6=11410304
84 W2=528 P4=-73984 Q22=348736 N4=100384 P6=10119552 Q42=-38072832 R222=237385728 N6=11611008
162 W2=528 P4=-73984 Q22=348736 N4=100384 P6=10119552 Q42=-38072832 R222=237385728 N6=11611008
152 W2=528 P4=-74240 Q22=349760 N4=100640 P6=10165120 Q42=-38315008 R222=239253504 N6=11725696
196 W2=528 P4=-74240 Q22=349760 N4=100640 P6=10165120 Q42=-38315008 R222=239253504 N6=11725696
172 W2=528 P4=-74368 Q22=350272 N4=100768 P6=10167424 Q42=-38354176 R222=239695872 N6=11762560
296 W2=528 P4=-74368 Q22=350272 N4=100768 P6=10167424 Q42=-38354176 R222=239695872 N6=11762560
308 W2=528 P4=-74624 Q22=351296 N4=101024 P6=10200704 Q42=-38547200 R222=241268736 N6=11864960
364 W2=528 P4=-74624 Q22=351296 N4=101024 P6=10200704 Q42=-38547200 R222=241268736 N6=11864960
20 P8=-1096964096 Q62=3587176448 Q44=3199254528 Q422=-17637007360 R2222=133150150656 N8=819258880
66 P8=-1096964096 Q62=3587176448 Q44=3198984192 Q422=-17635631104 R2222=133133635584 N8=819123712
44 P8=-1107298304 Q62=3639060480 Q44=3261276160 Q422=-18046369792 R2222=137294057472 N8=859801088
72 P8=-1107298304 Q62=3639060480 Q44=3261005824 Q422=-18044993536 R2222=137277542400 N8=859665920
84 P8=-1114200064 Q62=3673311232 Q44=3307315200 Q422=-18332008448 R2222=140218011648 N8=889181696
162 P8=-1114200064 Q62=3673311232 Q44=3307225088 Q422=-18331549696 R2222=140212506624 N8=889136640
152 P8=-1119115264 Q62=3698386944 Q44=3334578176 Q422=-18522570752 R2222=142135726080 N8=907597312
196 P8=-1119115264 Q62=3698386944 Q44=3334578176 Q422=-18522570752 R2222=142135726080 N8=907597312
172 P8=-1119324160 Q62=3698939904 Q44=3341811712 Q422=-18547007488 R2222=142426902528 N8=911472128
296 P8=-1119324160 Q62=3698939904 Q44=3341721600 Q422=-18546548736 R2222=142421397504 N8=911427072
308 P8=-1122965504 Q62=3717126144 Q44=3365650432 Q422=-18697265152 R2222=143963197440 N8=926819840
364 P8=-1122965504 Q62=3717126144 Q44=3365650432 Q422=-18697265152 R2222=143963197440 N8=926819840
152 P10=95234043904 Q82=-272575885312 Q64=-244352622592 Q622=1164697026560 Q442=1071621537792 Q4222=-6997221310464 R22222=61676840386560 N10=44234936320
196 P10=95234043904 Q82=-272575885312 Q64=-244351574016 Q622=1164688637952 Q442=1071606857728 Q4222=-6997057732608 R22222=61674827120640 N10=44234936320
308 P10=95561535488 Q82=-273947488256 Q64=-246401417216 Q622=1174845571072 Q442=1083847606272 Q4222=-7093158248448 R22222=62794918625280 N10=45657165824
364 P10=95561535488 Q82=-273947488256 Q64=-246400892928 Q622=1174841376768 Q442=1083840266240 Q4222=-7093076459520 R22222=62793911992320 N10=45657165824
```

## 3. All-order minimal-score sector compression, and finite optimization pattern

Complementing the peer score norm bounds, let U be the transitive skew matrix, d the antipodal sign word, z=Ud, extend both antiperiodically. Then z_(i+1)-z_i=-d_i-d_(i+1). For m even, z_i odd, so minimal squared norm is m iff every z_i=±1. On each adjacent transition the sign of z_i d_i flips: if z_i,d_i have opposite signs then the next d must be -d_i and z stays; if they agree then the next d is arbitrary and the new z must switch or stay so the product flips. Thus one of the two adjacent perfect matchings has all d pairings opposite. Conversely if d_(2i+1)=-d_(2i) for each i the prefix sums reset every pair, and z on both entries is -d_(2i), hence energy m; rotation handles the other matching (seam twisted). The two matchings cannot both work because full alternating d would be periodic at even m, not antiperiodic. Thus exactly 2^(m/2+1) words attain minimal squared norm, and after twisted rotation their types are in bijection with all antipodal sign-word types at half-size m/2: rotate to the first matching, keep d_(2i), and residual even rotations act by smaller twisted rotation. This is a literal two-to-one indexing reduction, not a formula for H.

For m=2,4,6,8,10,12,14 the counts 4,8,16,32,64,128,256 and corresponding rotation counts 1,1,2,2,4,6,10 were independently verified over all 21,844 words. The new m11 maximum is alternating, and m12 maximum compresses under this pairing to mask12 at m6, the peer's optimum there. Likewise the peer finite maxima at even m=4,6,8,10 compress to masks 0,2,2,10 at half-size, respectively optimal. This is an observed recursive optimizer pattern, not asserted at all orders.

## 4. Reproducible code

Compile C++17 with -O3 -march=native; census supports -fopenmp with up to four cores. It uses only ordinary integer counts. Separate code blocks are standalone programs. The Hamilton census includes both full m11/m12 rows and alternate-cut check. Exact masks and H outputs (sha256 of TSV m11 b39e6ca7b5eb1d900d536333263a5dd9780cb5cecc44a, m12 40a770d05a3bb7512a08a9c499a9f6c48e94bc3f83d671123d138341f2d5c124):
```
m11 rotation representatives
0:1307513741617961;2:1311931395441345;4:1315573688115829;6:1315573688115829;8:1318291571094021;10:1319084933775897;12:1321962061796953;14:1318291571094021;16:1319970657893445;18:1321703913624629;20:1324441673216677;22:1321703913624629;24:1326393876174505;26:1324441673216677;28:1326393876174505;30:1319970657893445;32:1320538621626949;34:1323321414916709;36:1325953241842849;38:1324262580805729;40:1327759160977813;42:1326859632481761;44:1328705477972881;46:1323321414916709;48:1328663746540777;50:1328705477972881;52:1330405707187921;54:1325953241842849;56:1331425975609849;58:1327759160977813;60:1328663746540777;66:1323868456841253;68:1326433328754641;70:1325861603187793;72:1328128347980561;74:1328351976931989;76:1330131810435421;78:1325861603187793;80:1328882724949077;82:1330050974761941;84:1331684334225765;86:1328351976931989;88:1332592985077825;90:1330050974761941;92:1330888448269825;98:1330888448269825;100:1332410950521373;102:1330131810435421;104:1333169667887297;106:1331684334225765;108:1332410950521373;110:1326433328754641;112:1333132787949369;114:1332592985077825;116:1333169667887297;118:1328128347980561;136:1327486661375617;138:1328856515800933;140:1330613978803853;146:1330444403723305;148:1332054945420025;150:1329869980725417;152:1332894243738317;154:1331502775047225;156:1332318071505613;162:1331131539902885;164:1332630990475385;166:1331502775047225;168:1333320059657589;170:1332988266249337;172:1333692272326665;178:1333785265956345;180:1334339088764857;182:1330444403723305;184:1334231995011057;198:1332318071505613;200:1332894243738317;202:1333692272326665;204:1334327203512121;210:1334339088764857;212:1334823511946057;214:1332054945420025;216:1334603255611405;218:1332630990475385;292:1331966035644637;298:1333428833981429;300:1334156591773357;306:1334156591773357;308:1334734093218221;330:1333982261781429;332:1334640868088381;338:1334559548968885;340:1335067604440421;682:1335424844851405
m12 rotation/converse representatives
0:182552344404926453;2:183040191052775229;4:183452056879901657;8:183774110911294601;10:183851629727872341;12:184188481401346373;16:183995299329021513;18:184163979309231513;20:184487910712370985;24:184735094768755253;32:184107887500826441;34:184378456309601641;36:184692127981995469;38:184469706778762893;40:184925838599203385;42:184780612459896237;44:185017504258430301;48:185071602661811957;52:185240973884955805;56:185398071639473701;66:184487613479109033;68:184794117246682269;70:184680923386942621;72:185017131206428765;74:184981501838358505;76:185211288491112433;80:185149042341626745;82:185204863997258537;84:185421153799497561;88:185567497847978413;92:185343439310015469;96:185185227491516405;100:185549038604104369;104:185681564949610413;112:185736484105022693;132:184790335292541789;136:185005871007912493;138:185083713603126681;140:185309873585975553;142:184892485043105453;144:185126845117356189;146:185296349763026629;148:185508967468226741;150:185182695982474949;152:185647870303679169;154:185398924657564149;156:185533881744460225;162:185421049835384793;164:185622944822510773;168:185747991156098505;170:185601584163671941;172:185725806239453157;176:185791902965696877;178:185737156562809269;180:185847527574857333;184:185894933023330877;188:185453477989953069;196:185647901147910721;200:185762004087983937;204:185842612637277685;212:185950441590919333;216:185986880552612353;232:186009304008392125;240:185961384808220325;274:185288865581770933;276:185501463688836773;280:185636525857918353;290:185402620041868341;292:185604480313481137;294:185494355385011441;296:185725665589534053;298:185693339926441113;300:185817640234077857;306:185821469000037857;308:185931902890441249;312:185975480136803665;314:185615429801744677;330:185803647666784601;332:185920517100787153;338:185917888043146969;340:186020852336648937;344:186053444251096789;348:185828627669174805;354:185954288732873573;356:186046283397935521;360:186064852059325861;364:185931909536291105;396:185941681939657093;404:186031038252940561;408:186056069512954501;420:186042440073295585;586:185792683058906237;588:185913372567320125;594:185903074779157693;596:186009860258379405;612:186027728279600701;660:186006020319707085;682:186098865635615341;684:186112897530598557;690:186120456983662797;716:186126930688520749;722:186128017846667517
```

Hamilton compiler and census:
```cpp
#include <bits/stdc++.h>
using namespace std;
using u32=uint32_t; using u64=uint64_t; using u128=__uint128_t;
string decimal(u128 n){if(!n)return "0";string s;while(n){s+=char('0'+n%10);n/=10;}reverse(s.begin(),s.end());return s;}
u128 run(int m,int mask,int cut,bool twisted=false){
 int n=2*m,L=max(cut,n-cut);u32 lim=1u<<n,full=lim-1;
 vector<u32> in(n),out(n);
 for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(i!=j){
  int d=(j-i+n)%n;bool w=d<m||(d==m&&((i<m)==bool(mask>>(i%m)&1)));
  if(twisted)w=!w;
  if(w){out[i]|=1u<<j;in[j]|=1u<<i;}
 }
 vector<u32> off(lim);u64 slots=0;
 for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k<=L){off[s]=slots;slots+=k;}}
 assert(slots<UINT32_MAX);
 vector<u32> E(slots),F(slots);
 for(u32 s=1;s<lim;s++){
  int k=__builtin_popcount(s);if(k>L)continue;
  u32 row=off[s],b=s;int ri=0;
  while(b){u32 bit=b&-b;b-=bit;int i=__builtin_ctz(bit);u32 t=s^bit;if(!t){E[row+ri]=F[row+ri]=1;ri++;continue;}
   u32 q=off[t],e=0,f=0,u=t;int rj=0;
   while(u){u32 jb=u&-u;u-=jb;if(in[i]&jb)e+=E[q+rj];else f+=F[q+rj];rj++;}
   E[row+ri]=e;F[row+ri]=f;ri++;
  }
 }
 u128 total=0;
 for(u32 s=1;s<lim;s++)if(__builtin_popcount(s)==cut){
  u32 t=full^s,row=off[s],q=off[t],b=s;int ri=0;
  while(b){u32 bit=b&-b;b-=bit;int i=__builtin_ctz(bit);
   u32 u=t;int rj=0;u64 f=0;
   while(u){u32 jb=u&-u;u-=jb;if(out[i]&jb)f+=F[q+rj];rj++;}
   total+=u128(E[row+ri])*f;ri++;
  }
 }
 cerr<<"m="<<m<<" mask="<<mask<<" cut="<<cut<<" slots="<<slots<<" done\n";
 return total;
}
int main(){
 for(int m:{11,12}){
  vector<int> reps;vector<bool> seen(1<<m,false);
  auto shift=[&](int y){return ((y<<1)&((1<<m)-1))|(1-(y>>(m-1)&1));};
  for(int mask=0;mask<(1<<m);mask++)if(!seen[mask]){
   reps.push_back(mask);int y=mask;
   do{seen[y]=true;y=shift(y);}while(y!=mask);
   if(m==12){int r=0;for(int i=0;i<m;i++)r=(r<<1)|(mask>>i&1);y=r;do{seen[y]=true;y=shift(y);}while(y!=r);}
  }
  vector<u128> H(reps.size());
  #pragma omp parallel for schedule(dynamic)
  for(int i=0;i<(int)reps.size();i++)H[i]=run(m,reps[i],m);
  for(int i=0;i<(int)reps.size();i++)cout<<m<<" "<<reps[i]<<" "<<decimal(H[i])<<"\n";
  cout<<"END "<<m<<endl;
 }
 for(int k:{20,66})cout<<k<<" alternate cut/converse "<<decimal(run(12,k,11,true))<<endl;
}
```
Signed block sums through 6/8/10 respectively:
```cpp
#include <bits/stdc++.h>
using namespace std;
using i64=long long; using u32=uint32_t;
int main(){
 constexpr int n=24,m=12;constexpr u32 lim=1u<<n;
 int masks[]={20,66,44,72,84,162,152,196,172,296,308,364};
 vector<u32> off(lim);u32 slots=0;
 for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k<=7){off[s]=slots;slots+=k;}}
 for(int mask:masks){
  int A[n][n]={}; for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(i!=j){int d=(j-i+n)%n;A[i][j]=d<m?1:d>m?-1:(i<m?1:-1)*((mask>>(i%m)&1)?1:-1);}
  vector<int> E(slots);vector<int8_t> W3(lim);vector<int16_t> W5(lim);i64 P2=0,P4=0,P6=0,Q22=0,Q42=0,R222=0,vs[n]={},ps[n][n]={};
  for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k>7)continue;u32 row=off[s],b=s;int ri=0,sum=0;
    while(b){u32 bit=b&-b;b-=bit;int i=__builtin_ctz(bit);u32 t=s^bit;int e=0;if(!t)e=1;else{u32 q=off[t],u=t;int rj=0;while(u){u32 jb=u&-u;u-=jb;int j=__builtin_ctz(jb);e+=A[j][i]*E[q+rj++];}}E[row+ri++]=e;sum+=e;}
    if(k==3){W3[s]=sum;P2+=sum;int lab[3],i=0;for(u32 u=s;u;u&=u-1)lab[i++]=__builtin_ctz(u);for(int j=0;j<3;j++){vs[lab[j]]+=sum;for(int l=j+1;l<3;l++)ps[lab[j]][lab[l]]+=sum;}}
    if(k==5){W5[s]=sum;P4+=sum;} if(k==7)P6+=sum;
  }
  auto complement=[&](u32 s){int lab[6],k=0;for(u32 u=s;u;u&=u-1)lab[k++]=__builtin_ctz(u);i64 w=P2;
    for(int i=0;i<k;i++){w-=vs[lab[i]];for(int j=i+1;j<k;j++){w+=ps[lab[i]][lab[j]];for(int l=j+1;l<k;l++)w-=W3[(1u<<lab[i])|(1u<<lab[j])|(1u<<lab[l])];}}
    return w;
  };
  for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k==3)Q22+=i64(W3[s])*complement(s);if(k==5)Q42+=i64(W5[s])*complement(s);if(k==6){i64 z=0;for(u32 t=(s-1)&s;t;t=(t-1)&s)if(__builtin_popcount(t)==3)z+=i64(W3[t])*W3[s^t];R222+=z*complement(s);}}
  assert(Q22%2==0&&R222%6==0);
  cout<<mask<<" W2="<<P2<<" P4="<<P4<<" Q22="<<Q22<<" N4="<<P4+Q22/2<<" P6="<<P6<<" Q42="<<Q42<<" R222="<<R222<<" N6="<<P6+Q42+R222/6<<endl;
 }
}
```
```cpp
#include <bits/stdc++.h>
using namespace std;using i64=long long;using u32=uint32_t;
int main(){
 constexpr int n=24,m=12;constexpr u32 lim=1u<<n,full=lim-1;
 int masks[]={20,66,44,72,84,162,152,196,172,296,308,364};
 vector<u32> off(lim);u32 slots=0;for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k<=9){off[s]=slots;slots+=k;}}
 auto zeta=[&](vector<int>&z){for(int i=0;i<n;i++)for(u32 b=0;b<lim;b+=2u<<i)for(u32 j=0;j<(1u<<i);j++)z[b+j+(1u<<i)]+=z[b+j];};
 for(int mask:masks){
  int A[n][n]={};for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(i!=j){int d=(j-i+n)%n;A[i][j]=d<m?1:d>m?-1:(i<m?1:-1)*((mask>>(i%m)&1)?1:-1);}
  vector<int> E(slots);vector<int8_t> W3(lim);vector<int16_t> W5(lim),W7(lim);vector<int>Z5(lim),Z33(lim);i64 P8=0,Q62=0,Q44=0,Q422=0,R2222=0,P2=0,vs[n]={},ps[n][n]={};
  for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k>9)continue;u32 row=off[s],b=s;int ri=0,sum=0;while(b){u32 bit=b&-b;b-=bit;int i=__builtin_ctz(bit);u32 t=s^bit;int e=0;if(!t)e=1;else{u32 q=off[t],u=t;int rj=0;while(u){u32 jb=u&-u;u-=jb;int j=__builtin_ctz(jb);e+=A[j][i]*E[q+rj++];}}E[row+ri++]=e;sum+=e;}
    if(k==3){W3[s]=sum;P2+=sum;int lab[3],i=0;for(u32 u=s;u;u&=u-1)lab[i++]=__builtin_ctz(u);for(int j=0;j<3;j++){vs[lab[j]]+=sum;for(int l=j+1;l<3;l++)ps[lab[j]][lab[l]]+=sum;}}
    if(k==5)W5[s]=Z5[s]=sum;if(k==7)W7[s]=sum;if(k==9)P8+=sum;
  }
  for(u32 s=1;s<lim;s++)if(__builtin_popcount(s)==6){int z=0;for(u32 t=(s-1)&s;t;t=(t-1)&s)if(__builtin_popcount(t)==3)z+=int(W3[t])*W3[s^t];Z33[s]=z;}
  zeta(Z5);zeta(Z33);
  auto complement=[&](u32 s){int lab[7],k=0;for(u32 u=s;u;u&=u-1)lab[k++]=__builtin_ctz(u);i64 w=P2;for(int i=0;i<k;i++){w-=vs[lab[i]];for(int j=i+1;j<k;j++){w+=ps[lab[i]][lab[j]];for(int l=j+1;l<k;l++)w-=W3[(1u<<lab[i])|(1u<<lab[j])|(1u<<lab[l])];}}return w;};
  for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k==7)Q62+=i64(W7[s])*complement(s);if(k==5){Q44+=i64(W5[s])*Z5[full^s];Q422+=i64(W5[s])*Z33[full^s];}if(k==6){R2222+=i64(Z33[s])*Z33[full^s];}}
  assert(Q44%2==0&&Q422%2==0&&R2222%24==0);
  cout<<mask<<" P8="<<P8<<" Q62="<<Q62<<" Q44="<<Q44<<" Q422="<<Q422<<" R2222="<<R2222<<" N8="<<P8+Q62+Q44/2+Q422/2+R2222/24<<endl;
 }
}
```
```cpp
#include <bits/stdc++.h>
using namespace std;using i64=long long;using u32=uint32_t;
int main(){
 constexpr int n=24,m=12;constexpr u32 lim=1u<<n,full=lim-1;
 int masks[]={152,196,308,364};
 vector<u32> off(lim);u32 slots=0;for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k<=11){off[s]=slots;slots+=k;}}
 auto zeta=[&](vector<int>&z){for(int i=0;i<n;i++)for(u32 b=0;b<lim;b+=2u<<i)for(u32 j=0;j<(1u<<i);j++)z[b+j+(1u<<i)]+=z[b+j];};
 for(int mask:masks){
  int A[n][n]={};for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(i!=j){int d=(j-i+n)%n;A[i][j]=d<m?1:d>m?-1:(i<m?1:-1)*((mask>>(i%m)&1)?1:-1);}
  vector<int> E(slots),W9(lim);vector<int8_t> W3(lim);vector<int16_t> W5(lim),W7(lim),W33(lim);vector<int>Z5(lim),Z33(lim);i64 P10=0,Q82=0,Q64=0,Q622=0,Q442=0,Q4222=0,R22222=0,P2=0,vs[n]={},ps[n][n]={};
  for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k>11)continue;u32 row=off[s],b=s;int ri=0,sum=0;while(b){u32 bit=b&-b;b-=bit;int i=__builtin_ctz(bit);u32 t=s^bit;int e=0;if(!t)e=1;else{u32 q=off[t],u=t;int rj=0;while(u){u32 jb=u&-u;u-=jb;int j=__builtin_ctz(jb);e+=A[j][i]*E[q+rj++];}}E[row+ri++]=e;sum+=e;}
    if(k==3){W3[s]=sum;P2+=sum;int lab[3],i=0;for(u32 u=s;u;u&=u-1)lab[i++]=__builtin_ctz(u);for(int j=0;j<3;j++){vs[lab[j]]+=sum;for(int l=j+1;l<3;l++)ps[lab[j]][lab[l]]+=sum;}}
    if(k==5)W5[s]=Z5[s]=sum;if(k==7)W7[s]=sum;if(k==9)W9[s]=sum;if(k==11)P10+=sum;
  }
  E.clear();E.shrink_to_fit();
  for(u32 s=1;s<lim;s++)if(__builtin_popcount(s)==6){int z=0;for(u32 t=(s-1)&s;t;t=(t-1)&s)if(__builtin_popcount(t)==3)z+=int(W3[t])*W3[s^t];Z33[s]=W33[s]=z;}
  zeta(Z5);zeta(Z33);
  auto complement=[&](u32 s){int lab[9],k=0;for(u32 u=s;u;u&=u-1)lab[k++]=__builtin_ctz(u);i64 w=P2;for(int i=0;i<k;i++){w-=vs[lab[i]];for(int j=i+1;j<k;j++){w+=ps[lab[i]][lab[j]];for(int l=j+1;l<k;l++)w-=W3[(1u<<lab[i])|(1u<<lab[j])|(1u<<lab[l])];}}return w;};
  for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k==7){Q64+=i64(W7[s])*Z5[full^s];Q622+=i64(W7[s])*Z33[full^s];}
   if(k==8||k==9){i64 w=0;int lab[9],j=0;for(u32 u=s;u;u&=u-1)lab[j++]=__builtin_ctz(u);
    for(int a=0;a<k;a++)for(int b=a+1;b<k;b++)for(int c=b+1;c<k;c++){u32 t=(1u<<lab[a])|(1u<<lab[b])|(1u<<lab[c]);w+=i64(W3[t])*(k==8?W5[s^t]:W33[s^t]);}
    if(k==8){Q442+=w*Z5[full^s];Q4222+=w*Z33[full^s];}else{Q82+=i64(W9[s])*complement(s);R22222+=w*Z33[full^s];}
   }
  }
  assert(Q442%2==0&&Q622%2==0&&Q4222%6==0&&R22222%120==0);
  cout<<mask<<" P10="<<P10<<" Q82="<<Q82<<" Q64="<<Q64<<" Q622="<<Q622<<" Q442="<<Q442<<" Q4222="<<Q4222<<" R22222="<<R22222<<" N10="<<P10+Q82+Q64+Q622/2+Q442/2+Q4222/6+R22222/120<<endl;
 }
}
```
Modular interpolation evaluations:
```cpp
#include<bits/stdc++.h>
using namespace std;using u32=uint32_t;using u64=uint64_t;
constexpr int n=24,m=12,L=12;constexpr u32 P=65521,lim=1u<<n,full=lim-1;
vector<u32> off(lim);u32 slots=0;
u32 run(int mask,int tv){
 u32 in[n]={},out[n]={};for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(i!=j){int d=(j-i+n)%n;bool w=d<m||(d==m&&((i<m)==bool(mask>>(i%m)&1)));if(w){out[i]|=1u<<j;in[j]|=1u<<i;}}
 const u32 a=1+tv,b=(1+P-tv)%P;
 vector<uint16_t> E(slots),F(slots);
 for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k>L)continue;u32 row=off[s],bb=s;int ri=0;while(bb){u32 bit=bb&-bb;bb-=bit;int i=__builtin_ctz(bit);u32 t=s^bit;if(!t){E[row+ri]=F[row+ri]=1;ri++;continue;}
  u32 q=off[t],u=t,ei=0,eo=0,fi=0,fo=0;int j=0;while(u){u32 jb=u&-u;u-=jb;if(in[i]&jb){ei+=E[q+j];fi+=F[q+j];}else{eo+=E[q+j];fo+=F[q+j];}j++;}
  E[row+ri]=(u64(a)*ei+u64(b)*eo)%P;F[row+ri]=(u64(b)*fi+u64(a)*fo)%P;ri++;
 }}
 u64 total=0;for(u32 s=1;s<lim;s++)if(__builtin_popcount(s)==m){u32 t=full^s,row=off[s],q=off[t],bb=s;int ri=0;while(bb){u32 bit=bb&-bb;bb-=bit;int i=__builtin_ctz(bit);u32 u=t,fi=0,fo=0;int j=0;while(u){u32 jb=u&-u;u-=jb;if(out[i]&jb)fo+=F[q+j];else fi+=F[q+j];j++;}total+=(u64(E[row+ri])*((u64(a)*fo+u64(b)*fi)%P))%P;ri++;}if(total>(1ull<<60))total%=P;}
 return total%P;
}
int main(){
 for(u32 s=1;s<lim;s++){int k=__builtin_popcount(s);if(k<=L){off[s]=slots;slots+=k;}}
 int masks[]={152,196,308,364};u32 res[4][12]={};
 #pragma omp parallel for schedule(dynamic)
 for(int i=0;i<44;i++){int j=i/11,t=1+i%11;res[j][t]=run(masks[j],t);
 #pragma omp critical
 cerr<<masks[j]<<" "<<t<<" "<<res[j][t]<<endl;
 }
 for(int j=0;j<4;j++){cout<<masks[j];for(int t=1;t<=11;t++)cout<<" "<<res[j][t];cout<<endl;}
}
```
For interpolating, use ordinary Lagrange interpolation at x=t² mod65521 for t=0,...,11; feed the raw values in the output rows, with 24! at t=0. The resulting differences of the two remaining pairs have their first six coefficient entries zero (degrees 0,2,4,6,8,10), seventh entries 37224 and 30742 respectively. The raw G at t=1 equals 2^23 H as separately checked.

The archived obstruction combines an arithmetic coincidence of 7 with an actual geometric symmetry. Neither the tournament's symmetry nor its path-count spectrum determines the runner clearance. Our computed full-H differences show exactly which additional named combinatorial information the two spectral observers lose, and cannot be used to infer a global extremal LRC/Chan–Pak conclusion.
