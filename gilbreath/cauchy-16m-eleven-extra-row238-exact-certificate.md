# 16,777,216 half-gap panel: eleven-extra guard certificate

The independent [thirteen-extra certificate](https://github.com/eliottcassidy2000/each-problem/commit/b23e7531d04ce12cea98d564bd25a598a1105ab5) admits another deletion of 107 and 131. The complete scan succeeds with extras

    11,13,17,19,23,29,37,43,53,71,89

over base 3,5,7; sum of extras 405, maximum extra 89.

At exact dyadic bucket and parity, preserve every feasible offset through the full literal guard language, anchored at initial prime 3 but with *no final endpoint pin*. The binary local cone scan is exhaustive in that language. The final line is

    16777216 238 310248343 237 10655497 149600 282890870 149600 321616180

Thus every admitted tape is zero in the off-wall binary row 238. Actual tape at row 237 has a nonzero value at index 10655497 (lower witness independently re-sieved in the [twenty-extra scan](https://github.com/eliottcassidy2000/each-problem/commit/f80552cafd7f4fe4c22a946b8110f41c5d45b7b7)); row 238 remains intrinsically sharp. This establishes an eleven-extra upper bound, not minimality or an infinite proof.

Exact replay:
```sh
g++ -O3 -std=c++17 scanner.cpp -o scanner
./scanner 16777216 238 11 13 17 19 23 29 37 43 53 71 89
```

Scanner SHA256 58485e2adafdf2386698583ccfc1a04d9823d1ae6e6b7eb06aed683b79e0e2b9. Output hash 5cb1f3ddb05e603939d612fb1c6eee6ceb24c3ef239dabbcb29bd8f9781cbd00.

## Exact scanner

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
 for(int i=0;i<N;i++){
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
  if((i+1)%262144==0)cerr<<i+1<<" "<<sum<<" "<<maxkeys<<" "<<pos.size()<<endl;
  if(A.size()>2000000){cerr<<"resource limit "<<i<<endl;return 3;}
 }
 cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<maxkeys<<" "<<trans<<endl;
}
```

## Full completed transcript and hashes
```
forward/backward exact offsets ready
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
262144 2 361 1
RECORD 271741 118
RECORD 271741 124
RECORD 271745 125
RECORD 271773 128
RECORD 271789 134
RECORD 271792 135
RECORD 271793 136
RECORD 436690 138
RECORD 436711 139
524288 3 1008 1
RECORD 733706 142
RECORD 733714 145
RECORD 733728 146
RECORD 733732 147
RECORD 733734 149
RECORD 733736 151
RECORD 733738 153
RECORD 733740 155
RECORD 733742 157
786432 1 1008 1
1048576 1 2432 1
RECORD 1094419 158
RECORD 1094422 159
RECORD 1094423 160
RECORD 1094435 161
RECORD 1094437 163
1310720 1 2432 1
RECORD 1319943 169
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
RECORD 1320043 189
1572864 3 2432 1
1835008 1 2432 1
2097152 1 2432 1
2359296 1 3480 1
2621440 12 96753 1
2883584 2 96753 1
3145728 24 96753 1
3407872 4 96753 1
3670016 5 96753 1
3932160 2 96753 1
4194304 4 96753 1
4456448 14 96753 1
4718592 57 96753 1
4980736 3 96753 3
5242880 3 96753 1
5505024 5 96753 2
5767168 4 96753 1
6029312 6 96753 1
6291456 5 96753 1
6553600 8 96753 1
6815744 9 96753 1
RECORD 6957874 193
RECORD 6957876 196
RECORD 6957877 197
7077888 1 96753 1
7340032 2 96753 1
7602176 3 96753 1
7864320 2 96753 1
8126464 1 96753 1
8388608 2 96753 1
8650752 2 96753 1
8912896 3 96753 1
9175040 2 96753 1
9437184 1 96753 1
9699328 1 96753 1
9961472 6 96753 1
10223616 18 96753 2
10485760 3 96753 1
RECORD 10655460 209
RECORD 10655460 222
RECORD 10655461 223
RECORD 10655468 224
RECORD 10655469 225
RECORD 10655492 234
RECORD 10655495 235
RECORD 10655496 236
RECORD 10655497 237
10747904 1 96753 1
11010048 100 96753 2
11272192 16 96753 1
11534336 1 96753 1
11796480 16 96753 3
12058624 2 96753 1
12320768 6 96753 2
12582912 2 96753 1
12845056 1 149600 1
13107200 6 149600 1
13369344 5 149600 1
13631488 2 149600 1
13893632 3 149600 1
14155776 27 149600 1
14417920 123 149600 1
14680064 2 149600 1
14942208 4 149600 1
15204352 1 149600 1
15466496 4 149600 1
15728640 5 149600 2
15990784 3 149600 1
16252928 2 149600 1
16515072 4 149600 1
16777216 10 149600 5
16777216 238 310248343 237 10655497 149600 282890870 149600 321616180
58485e2adafdf2386698583ccfc1a04d9823d1ae6e6b7eb06aed683b79e0e2b9  /tmp/cauchy_guards_explicit.cpp
5cb1f3ddb05e603939d612fb1c6eee6ceb24c3ef239dabbcb29bd8f9781cbd00  /tmp/cauchy_lagrange11_16m.out
```
