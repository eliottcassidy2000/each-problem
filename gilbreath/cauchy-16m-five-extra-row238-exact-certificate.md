# Five-extra-prime exact 16M row-238 Gilbreath guard certificate

The [seven-extra certificate](https://github.com/eliottcassidy2000/each-problem/commit/ca9fff31b6f45364ae8994430289a7bad30ec8fd) survives removing 29 and 37. The five remaining extras above the base 3,5,7 are

    11,13,17,19,23

Sum 83, maximum 23. Preserve the same dyadic bucket and parity observations of the first 16,777,216 consecutive half-gaps beginning at prime 3, with exact endpoint guard admissibility and no final endpoint pin. The completed exhaustive scan exited normally, with final line:

    16777216 238 310248343 237 10655497 2584476 842911366 2571930 996718793

Every admissible tape has off-wall row 238 in {0,1}, equivalently actual doubled off-wall entries ≤2. The earlier [sharp actual row-237 witness](https://github.com/eliottcassidy2000/each-problem/commit/5bb4f6ae5e38324a38eeab085a62c4b3f8ca83ca) persists. This is an exact finite upper bound of five extra guards, not a proof of guard optimality nor an unbounded Gilbreath proof.

**State invariant.** The scanner preserves each possible cumulative endpoint displacement in the forward/backward bank (a bitset keyed by the most recent right-facing difference cone). Truncation is lossless because the parity at every depth is fixed by the original parity observations: if all earlier cone entries above the last >1 are binary, they are exactly those parity bits. Once both compared entries are binary their difference remains binary; higher omitted positions are reconstructed from that fixed parity. Every legal half-gap choice h in (dyadic top/2,top] with matching parity is tried; e=d+(h-x_i)/2 is the exact displacement in units of 4. The guard check tests literal endpoints. The resource cap protects execution only and cannot yield success: it exits code 3. A failed row check exits code 2. Here the final code was 0 after all 64 checkpoints.

**Restart provenance.** The initial 2,000,000-key cap halted at index 12,592,074, NOT a mathematical counterexample. Restart from the preceding exact saved checkpoint 12,582,912 with cap 4,000,000. Subsequently the exact check resumed from 14,155,776; an overlapping attempted duplicate restart was interrupted, and the continuing original run completed. All duplicate checkpoint lines agree literally. The resumed algorithm regenerates the exact offset banks, reads the actual cone keys, bitsets, parity and cumulative counters, never skips a chunk. The transcript below is the ordered distinct mathematical record and progress lines from both logs (restart/resource diagnostic lines omitted, not an uninterrupted raw transcript). All 64 checkpoint positions are exactly 262,144 apart; same-index duplicates were checked for exact equality. Final peak keys 2,571,930, peak state count 2,584,476, transitions 996,718,793.

## Reproduction

Extract scanner.cpp below into a fresh directory without any existing checkpoint (only resume from an exact checkpoint for these SAME inputs), compile and run:
```sh
g++ -O3 -std=c++17 scanner.cpp -o scanner
./scanner 16777216 238 11 13 17 19 23
```
The source is the actual resumed scanner with local checkpoint filenames made relative for portability. It differs from the [B11 exact transition code](https://github.com/eliottcassidy2000/each-problem/blob/5bb4f6ae5e38324a38eeab085a62c4b3f8ca83ca/gilbreath/cauchy-16m-eleven-extra-row238-exact-certificate.md) only in checkpoint I/O and cap. No approximation or change to the finite language.

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int N=atoi(argv[1]);vector<bool>b(22*N+50000);vector<int>x,P={3};int prev=3;
 for(int p=3;p<int(b.size())&&int(x.size())<N;p+=2)if(!b[p]){
 if(p>3){x.push_back((p-prev)/2);P.push_back(p);}prev=p;
 if(1LL*p*p<b.size())for(int j=p*p;j<int(b.size());j+=2*p)b[j]=true;}
 assert((int)x.size()==N);
 vector<int>G={3,5,7}; 
 for(int i=3;i<argc;i++)G.push_back(atoi(argv[i])); auto ok=[&](int p){for(int g:G)if(p%g==0&&p!=g)return false;return p>0;};
 vector<vector<int>> bank(N+1);bank[0]={0};
 for(int i=0;i<N;i++){int top=1;while(top<x[i])top*=2;auto &next=bank[i+1];
 for(int h=top/2+1;h<=top;++h)if((h-x[i])%2==0)for(int d:bank[i]){int e=d+(h-x[i])/2;if(ok(P[i+1]+4*e))next.push_back(e);}
 sort(next.begin(),next.end());next.erase(unique(next.begin(),next.end()),next.end());assert(!next.empty()&&next.size()<=64);}
 for(int i=N-1;i>=0;--i){int top=1;while(top<x[i])top*=2;auto &now=bank[i];auto &next=bank[i+1];vector<int>keep;
 for(int d:now){for(int h=top/2+1;h<=top;++h)if((h-x[i])%2==0){int e=d+(h-x[i])/2;if(binary_search(next.begin(),next.end(),e)){keep.push_back(d);break;}}} now.swap(keep);assert(!now.empty());}
 cerr<<"forward/backward exact offsets ready"<<endl;
 vector<int>pos={0},next;uint64_t mask=1;
 unordered_map<string,uint64_t>A,B;A[""]=1;unsigned char parity[4096]={},pnew[4096],buf[4096];
 int R=atoi(argv[2]),last=-1,at=-1;long long peak=0,total=0,trans=0,maxkeys=0;
 int start=0; ifstream ck("cauchy_B5_checkpoint.txt");
 if(ck){int count,plen; ck>>start>>last>>at>>peak>>total>>trans>>maxkeys>>count>>plen; A.clear(); for(int j=0;j<plen;j++){int z;ck>>z;parity[j]=z;} for(int a=0;a<count;a++){uint64_t bits;int len;ck>>bits>>len;string s;for(int j=0;j<len;j++){int z;ck>>z;s.push_back(char(z));}A[s]=bits;}assert(ck&&start>=0&&start<=N);cerr<<"RESUME "<<start<<endl;}
 for(int i=start;i<N;i++){
  int top=1;while(top<x[i])top*=2;vector<int>hs;pos=bank[i];next=bank[i+1];for(int h=top/2+1;h<=top;++h)if((h-x[i])%2==0)hs.push_back(h);
  vector<vector<uint64_t>>maps;
  for(int h:hs){vector<uint64_t> m;for(int d:pos){int e=d+(h-x[i])/2; auto k=lower_bound(next.begin(),next.end(),e);
    m.push_back(k!=next.end()&&*k==e&&ok(P[i+1]+4*e)?(1ULL<<(k-next.begin())):0);
  }maps.push_back(move(m));}
  int len=min(i,R);pnew[0]=x[i]&1;for(int j=0;j<len;++j)pnew[j+1]=parity[j]^pnew[j];B.clear();
  for(auto &[s,bits]:A)for(int u=0;u<(int)hs.size();u++){
    uint64_t b=bits,nb=0;while(b){int k=__builtin_ctzll(b);b&=b-1;nb|=maps[u][k];}
    if(!nb)continue;int h=hs[u],high=h>1?0:-1,prevlen=s.size();buf[0]=h;
    for(int j=0;j<len;++j){if(h<=1&&j>=prevlen){h=pnew[len];break;}
      h=abs(h-(j<prevlen?(unsigned char)s[j]:parity[j]));buf[j+1]=h;if(h>1)high=j+1;}
    if(h>1){cout<<"FAIL "<<i<<" "<<len<<" "<<h<<endl;return 2;}
    if(high>last){last=high;at=i;cout<<"RECORD "<<at<<" "<<last<<endl;}
    B[string((char*)buf,high+1)]|=nb;++trans;
  }
  assert(!B.empty());swap(A,B);swap(pos,next);copy(pnew,pnew+min(i+1,R),parity);
  long sum=0;for(auto &[s,bits]:A)sum+=__builtin_popcountll(bits);
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if((i+1)%262144==0){cerr<<i+1<<" "<<sum<<" "<<maxkeys<<" "<<pos.size()<<endl;
 ofstream ck("cauchy_B5_checkpoint.tmp");ck<<i+1<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<trans<<" "<<maxkeys<<" "<<A.size()<<" "<<min(i+1,R)<<"\n";
 for(int j=0;j<min(i+1,R);j++)ck<<int(parity[j])<<" ";ck<<"\n";
 for(auto &[s,bits]:A){ck<<bits<<" "<<s.size();for(unsigned char c:s)ck<<" "<<int(c);ck<<"\n";}
 ck.close();rename("cauchy_B5_checkpoint.tmp","cauchy_B5_checkpoint.txt");}
  if(A.size()>4000000){cerr<<"resource limit "<<i<<endl;return 3;}
 }
 cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<maxkeys<<" "<<trans<<endl;
}

```

## Ordered distinct records and checkpoints

```
RECORD 2 0
RECORD 8 1
RECORD 15 2
RECORD 16 3
RECORD 28 7
RECORD 32 8
RECORD 67 9
RECORD 107 11
RECORD 109 13
RECORD 187 14
RECORD 190 15
RECORD 191 16
RECORD 192 17
RECORD 193 18
RECORD 309 21
RECORD 761 22
RECORD 896 25
RECORD 898 33
RECORD 2213 37
RECORD 2808 46
RECORD 2809 47
RECORD 2810 48
RECORD 2811 49
RECORD 3415 50
RECORD 4258 55
RECORD 5998 56
RECORD 6000 61
RECORD 6001 62
RECORD 6002 63
RECORD 23329 67
RECORD 31567 71
RECORD 31599 74
RECORD 31600 75
RECORD 31603 78
RECORD 31604 79
RECORD 31615 85
RECORD 31623 90
RECORD 31625 93
RECORD 92714 95
RECORD 104069 109
RECORD 118603 110
RECORD 118604 111
RECORD 118615 113
RECORD 118617 115
RECORD 118619 117
262144 3 1425 1
RECORD 271741 118
RECORD 271741 124
RECORD 271745 125
RECORD 271773 128
RECORD 271789 134
RECORD 271792 135
RECORD 271793 136
RECORD 436690 138
RECORD 436711 139
524288 18 2592 2
RECORD 733706 142
RECORD 733714 145
RECORD 733728 146
RECORD 733732 147
RECORD 733734 149
RECORD 733736 151
RECORD 733738 153
RECORD 733740 155
RECORD 733742 157
786432 1 2592 1
1048576 2 10530 1
RECORD 1094419 158
RECORD 1094422 159
RECORD 1094423 160
RECORD 1094435 161
RECORD 1094437 163
1310720 2 14445 1
RECORD 1319943 173
RECORD 1319943 176
RECORD 1319947 177
RECORD 1319949 179
RECORD 1319951 180
RECORD 1319952 181
RECORD 1319953 182
RECORD 1319955 183
RECORD 1319957 185
RECORD 1319961 186
RECORD 1319967 187
RECORD 1320023 189
RECORD 1320027 192
RECORD 1320031 193
RECORD 1320033 195
RECORD 1320051 200
1572864 3 14445 1
1835008 1 16804 1
2097152 1 16804 1
2359296 4 16804 1
2621440 12 155879 1
2883584 13 155879 1
3145728 34 155879 1
3407872 15 155879 1
3670016 5 155879 1
3932160 2 155879 1
4194304 4 155879 1
4456448 35 155879 1
4718592 201 175085 1
4980736 3 175085 3
RECORD 5187964 203
RECORD 5187976 205
RECORD 5187980 208
RECORD 5187981 209
5242880 3 175085 1
5505024 5 175085 2
5767168 4 175085 1
6029312 6 175085 1
6291456 5 175085 1
6553600 8 175085 1
6815744 21 175085 1
7077888 1 175085 1
7340032 4 175085 2
7602176 3 175085 1
7864320 2 208990 1
8126464 1 208990 1
8388608 2 208990 1
8650752 3 208990 1
8912896 3 208990 1
9175040 4 208990 1
9437184 1 208990 1
9699328 1 208990 1
9961472 8 208990 1
10223616 24 208990 2
10485760 9 208990 1
RECORD 10655460 222
RECORD 10655461 223
RECORD 10655468 224
RECORD 10655469 225
RECORD 10655492 234
RECORD 10655495 235
RECORD 10655496 236
RECORD 10655497 237
10747904 1 208990 1
11010048 173 208990 2
11272192 20 208990 1
11534336 1 208990 1
11796480 20 208990 3
12058624 4 208990 2
12320768 13 208990 2
12582912 4 208990 1
12845056 1 2571930 1
13107200 36 2571930 2
13369344 9 2571930 1
13631488 2 2571930 1
13893632 3 2571930 1
14155776 34 2571930 1
14417920 462 2571930 1
14680064 4 2571930 1
14942208 4 2571930 1
15204352 26 2571930 1
15466496 4 2571930 1
15728640 30 2571930 2
15990784 4 2571930 1
16252928 2 2571930 1
16515072 6 2571930 2
16777216 10 2571930 5
16777216 238 310248343 237 10655497 2584476 842911366 2571930 996718793
```

SHA256 (source with portable relative checkpoint paths, normalized transcript, and both raw original logs):
    hash source 19480d4f2ac84a51ce15b71c2ae12f032d4ac47b5523ecda26d506b138708c3a trans fe68f73cda89ff5c1cc61017965026068d58431c1ab8a16573cd1904428c87ac raw1 5cabb5e796d3e5b0729018d93d5d81b41608a5288413d7d230b4a3db2fc4c46b raw2 9a8ed0307e10fcb95d4ba82ee55babc236878e8bebd5e70af71d3201bd3d8784 checkpoints 64

The finite guard language is much larger than before: the approximately 3.10-fold peak state growth relative to the seven-extra panel is a computational price, not a mathematical estimate of infinite convergence. Next test should not promise success at fewer guards until a complete scan or explicit failing admissible cone is available.
