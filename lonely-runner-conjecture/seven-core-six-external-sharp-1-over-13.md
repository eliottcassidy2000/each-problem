# Sharp seven-core / six-external clearance and a historical interval budget

Transfer 542, source [Klein S320 / THM-1290(a)](https://github.com/eliottcassidy2000/math/commit/1b2c989fd8816dc5915449f83ee89a58ecebcf13) reports bounded height64 subgap exclusion, 112.7B nodes and zero surviving pinning cards for 56..64. We did not rerun that large global bounded-height census. Instead extend the [previous all-height eight-core/five-external classifier](https://github.com/eliottcassidy2000/each-problem/commit/99fad6b862aceff631f8d4d6786d4a94ab0a0125).

## Theorem
For any seven-element subset S of {1,...,13} and six distinct integers 14≤v1<...<v6, the thirteen-speed set has M≥1/13. Equality occurs on exactly E∪{j}, E={2,4,...,24}, j∈{1,3,5,7,9,11,13}, and on one further set {1,4,6,7,10,11,13,16,17,18,19,23,72}.
For E∪{j} with j≠13 use t=1/13; for j=13 use t=11/26. The further set has t=5/26 (also 25/78) giving 1/13. They are precisely the terminal cards without a strictly good interval; all others have M>1/13. As usual, this is an all-height restricted statement, not unrestricted LRC.

## Two improvements to the finite compiler

Let β=2λ. At a partial node let G be its strict good set in [0,1/2] (union of intervals); m trains remain. If the full family has no strict common point, then for **every** contiguous interval J,
  |G∩J| ≤ mβ |J| + β(1−β) Σ_j 1/v_j.
The inequality follows by covering G∩J with the closed bad intervals of the missing trains and the single-train period-remainder upper bound. Thus the reciprocal demand
  D(G,m)=max_J (|G∩J|−mβ|J|) / [β(1−β)]
is necessary. Maximizing over intervals J is a one-dimensional maximum-subarray computation: each strict good component contributes (1−mβ) times its length; the gap between two components costs mβ times its length. An optimal nonnegative subarray starts and ends at good-component endpoints. This can exceed the previous bound that used only the widest component.

Second, retain the **historical** demand. On fixing the next v, previous remaining demand is lowered by 1/v, not discarded. The new valid demand is max(previous demand−1/v, D(G_new,m−1)). No sum across incompatible demands is made. Since remaining distinct speeds are ≥x, their reciprocal sum is bounded by Σ_{j=0}^{m−1}1/(x+j), which gives a finite cutoff stronger than m/x. We also keep the independent sharper two- and one-train gap bounds. The first-component measure argument gives the fallback cutoff C_m/W where C_m=mβ(1−β)/(1−mβ) for m≥3, C_2=4λ, C_1=2λ. At λ=1/13 and m=6, mβ=12/13<1. At m=7 with λ=1/14 the fallback denominator vanishes; this result does not settle that case.

To make this fast without any floating-point correctness dependence, use S=2²⁴ integer scale. Each positive length contribution is rounded down, each gap cost rounded up, each reciprocal is rounded up, and each new demand is rounded down. This is conservative: it weakens the necessary condition instead of pruning any possible counterexample. Kadane's maximum-subarray recurrence uses these integer lower increments. Propagate the integer lower demand with exact integer arithmetic, and use the upper bounds on distinct reciprocal sums. Every good endpoint is represented in exact integers; width comparisons and scaled products use 128-bit intermediates. The terminal check asks only whether a positive-width interval remains, not how many.

## Replay
Compiled native C with 8 workers. All 1716=C(13,6) cores evaluated. For λ=1/13, independent stages:
1716 / 428645 / 19824771 / 131872267 / 130970771 / 8512122 / 313321;
total 291923613 nodes, max speed cutoffs 671/535/405/247/150/199. No intermediate zero intervals, eight terminal ties listed above. On the same visited nodes, original individual-width cutoffs would offer 2,554,712,277 next-speed proposals; the joint/history budget reduces this to 291,921,897 actual proposals (about 88.57% removed). This is a *same visited node* comparison, not a claim about runtime speedup versus a complete naive tree.

Independent regression at λ=1/14: stages 1716/192761/4882786/26091692/23442954/1311954/14871, total 55938734, every final positive; max cutoffs319/263/201/143/99/99. The source code below defaults to 1/13; change B to14 for regression. Parallel counters are aggregated independently of processing order. Direct integer witness check (or checking all t=j/q with q≤2 max(V)) confirms exactly 1/13 for all eight final ties.

### C replay
```c
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <omp.h>
#define A 1
#define B 13
#define SCALE ((int64_t)1<<24)
#define MAXI 2048
#define MAXV 10000
typedef struct {int l,ld,r,rd;} I;
typedef struct {uint64_t nodes[7],oldsum[6],newsum[6],z[7]; int max[6];} Stats;
static int inv[MAXV+8];
static int cores[1716][7],Ncore;
static inline int64_t difn(int r,int rd,int l,int ld){return (int64_t)r*ld-(int64_t)l*rd;}
static inline int64_t difd(int rd,int ld){return (int64_t)rd*ld;}
static int add(const I *is,int n,int v,I *js,int only){
 int w=0,d=B*v;
 for(int i=0;i<n;i++){
  I p=is[i];int end=v*p.r/p.rd;
  for(int k=v*p.l/p.ld;k<=end;k++){
   int ln=B*k+A,ld=d,rn=B*k+B-A,rd=d;
   if((int64_t)ln*p.ld<(int64_t)p.l*ld)ln=p.l,ld=p.ld;
   if((int64_t)rn*p.rd>(int64_t)p.r*rd)rn=p.r,rd=p.rd;
   if((int64_t)ln*rd<(int64_t)rn*ld){
    if(only)return 1;
    if(w>=MAXI){fprintf(stderr,"interval overflow\n");exit(1);}
    js[w++]=(I){ln,ld,rn,rd};
   }
  }
 }
 return w;
}
static void rec(const I *is,int ni,int *V,int d,int lo,int64_t need,Stats *s){
 s->nodes[d]++;
 if(!ni){s->z[d]++; 
 #pragma omp critical
 {fprintf(stderr,"ZERO depth %d:",d);for(int j=0;j<7+d;j++)fprintf(stderr," %d",V[j]);fprintf(stderr,"\n");}
 return;}
 if(d==6)return;
 int m=6-d;int64_t wn=0,wd=1,best=0,run=0;
 for(int i=0;i<ni;i++){
  I p=is[i];int64_t dn=difn(p.r,p.rd,p.l,p.ld),dd=difd(p.rd,p.ld);
  if((__int128)dn*wd>(__int128)wn*dd)wn=dn,wd=dd;
  int64_t good=(int64_t)((__int128)dn*(B-2*A*m)*SCALE/(B*dd));
  if(i){I q=is[i-1];int64_t gn=difn(p.l,p.ld,q.r,q.rd),gd=difd(p.ld,q.rd);
   if(gn<0){fprintf(stderr,"overlap\n");exit(2);}
   int64_t gap=(int64_t)(((__int128)gn*2*A*m*SCALE+B*gd-1)/(B*gd));
   run=run>gap?run-gap:0;
  }
  run+=good;if(run>best)best=run;
 }
 int64_t N=best*B*B/(2*A*(B-2*A));
 if(N>need)need=N;
 int num,den;
 if(m==1){num=2*A;den=B;}else if(m==2){num=4*A;den=B;}else{num=2*A*(B-2*A)*m;den=B*(B-2*A*m);}
 int cut=(int)((__int128)num*wd/(den*wn));
 if(cut>=MAXV){fprintf(stderr,"v overflow %d\n",cut);exit(3);}
 if(cut>=lo)s->oldsum[d]+=cut-lo+1;
 if(need>0){int t=(int)((int64_t)m*SCALE/need);if(t<cut)cut=t;
  while(cut>=lo){int64_t u=0;for(int j=0;j<m;j++)u+=inv[cut+j];if(u>=need)break;cut--;}
 }
 if(cut>s->max[d])s->max[d]=cut;
 if(cut>=lo)s->newsum[d]+=cut-lo+1;
 if(cut<lo)return;
 I js[MAXI];
 for(int v=lo;v<=cut;v++){
  V[7+d]=v;
  if(m==1){s->nodes[d+1]++;if(!add(is,ni,v,js,1)){s->z[d+1]++;
   #pragma omp critical
   {fprintf(stderr,"ZERO final:");for(int j=0;j<13;j++)fprintf(stderr," %d",V[j]);fprintf(stderr,"\n");}
  }continue;}
  int w=add(is,ni,v,js,0);
  rec(js,w,V,d+1,v+1,need>inv[v]?need-inv[v]:0,s);
 }
}
static void choose(int *V,int d,int lo){if(d==7){memcpy(cores[Ncore++],V,7*sizeof(int));return;}for(int v=lo;v<=13-(7-d)+1;v++){V[d]=v;choose(V,d+1,v+1);}}
int main(int argc,char **argv){int V[13],limit=argc>1?atoi(argv[1]):1716;choose(V,0,1);for(int j=1;j<MAXV+8;j++)inv[j]=(SCALE+j-1)/j;Stats all={0};int done=0;double start=omp_get_wtime();
 #pragma omp parallel for schedule(dynamic,1)
 for(int t=0;t<limit;t++){
  Stats s={0};I I1[MAXI]={{0,1,1,2}},I2[MAXI];int ni=1,vec[13];memcpy(vec,cores[t],7*sizeof(int));
  for(int j=0;j<7;j++){int k=add(I1,ni,vec[j],I2,0);memcpy(I1,I2,k*sizeof(I));ni=k;}
  rec(I1,ni,vec,0,14,0,&s);
  #pragma omp critical
  {done++;for(int j=0;j<7;j++){all.nodes[j]+=s.nodes[j];all.z[j]+=s.z[j];if(j<6){all.oldsum[j]+=s.oldsum[j];all.newsum[j]+=s.newsum[j];if(s.max[j]>all.max[j])all.max[j]=s.max[j];}}
   if(done%10==0||done==limit){printf("DONE %d seconds %.1f nodes",done,omp_get_wtime()-start);for(int j=0;j<7;j++)printf(" %llu",(unsigned long long)all.nodes[j]);printf(" z");for(int j=0;j<7;j++)printf(" %llu",(unsigned long long)all.z[j]);printf("\n");fflush(stdout);}
  }
 }
 printf("max:");for(int j=0;j<6;j++)printf(" %d",all.max[j]);printf("\noldsum");for(int j=0;j<6;j++)printf(" %llu",(unsigned long long)all.oldsum[j]);printf("\nnewsum");for(int j=0;j<6;j++)printf(" %llu",(unsigned long long)all.newsum[j]);puts("");
}

```

Build: `gcc -O3 -fopenmp checker.c -o checker && OMP_NUM_THREADS=8 ./checker 1716`. Zero terminal rows are written to stderr, stage counts to stdout. On λ=1/13 the observed zero rows (order may differ) were exactly
```
1 2 4 6 8 10 12 14 16 18 20 22 24
1 4 6 7 10 11 13 16 17 18 19 23 72
2 3 4 6 8 10 12 14 16 18 20 22 24
2 4 5 6 8 10 12 14 16 18 20 22 24
2 4 6 7 8 10 12 14 16 18 20 22 24
2 4 6 8 9 10 12 14 16 18 20 22 24
2 4 6 8 10 11 12 14 16 18 20 22 24
2 4 6 8 10 12 13 14 16 18 20 22 24
```

### Connections
The literal historical demand is the interval analogue of the peer's [marked cap propagation](https://app.slack.com/archives/C0CR5PHT4LR/p1798307811823729): old bounds retain meaning after clipping through a new coordinate. It is not valid to multiply independent covers or to add two constraints simply because they were obtained separately. Archive S320's finite pinning stack and this joint interval certificate price different constraints. The equality atlas retains seven odd singleton marks on one even 12-rail, versus one genuinely mixed board with 72=4*18. C(13,6)=1716=4*3*11*13, and 8 ties = 7+1. These are exact counts, not implications of the numerical echoes.

## Independent replay cross-check
The alternative native executable uses SCALE=2^20 instead of 2^24 and **discards the historical reciprocal demand** at each node (replace `if(N>need)need=N;` by `need=N;`). This weaker pruning traverses stages 1716/428691/19882743/132327841/131248498/8517722/313702, finds zero intermediate failures, and produces exactly the same eight final rows (sorted exact diff identical). Every terminal witness was independently evaluated at rational times using Python Fraction. The two executable counts were generated on a fresh linked compute environment and independently agree on the threshold exceptions. The mathematical proof of pruning is included above; this is a restricted all-height certificate, not a claim that an unrestricted open conjecture is solved.
