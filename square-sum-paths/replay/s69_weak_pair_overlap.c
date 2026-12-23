#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
typedef uint64_t U;
typedef struct{U mask; unsigned char p[64];} Path;
static int N,goal,upto,path[64];static U adj[64],all;static Path* paths;static int size,capacity;
static int square(int x){for(int i=1;i*i<=x;i++)if(i*i==x)return 1;return 0;}
static void push(){if(size==capacity){capacity=capacity?2*capacity:256;paths=realloc(paths,(size_t)capacity*sizeof(Path));if(!paths)exit(2);}Path*p=paths+size++;p->mask=0;for(int i=0;i<N;i++){p->p[i]=path[i];if(i%2==0&&path[i]<=upto)p->mask|=1ULL<<path[i];}}
static void dfs(int cur,U rem,int len){
 if(!rem){if(cur==goal)push();return;}
 if(cur==goal)return;
 U R=rem|1ULL<<cur;
 for(U t=rem;t;t&=t-1){int u=__builtin_ctzll(t);int d=__builtin_popcountll(adj[u]&R);if(d<1||(u!=goal&&d<2))return;}
 for(U t=adj[cur]&rem;t;t&=t-1){int v=__builtin_ctzll(t);path[len]=v;dfs(v,rem^(1ULL<<v),len+1);}
}
static int cmp(const void*a,const void*b){U x=((const Path*)a)->mask,y=((const Path*)b)->mask;return x<y?-1:x>y;}
static Path* enumerate(int n,int cap,int *len){N=n;goal=n%2?10:8;upto=cap;paths=0;size=capacity=0;all=((1ULL<<(N+1))-2);memset(adj,0,sizeof adj);for(int u=1;u<=N;u++)for(int v=1;v<=N;v++)if(u!=v&&square(u+v))adj[u]|=1ULL<<v;path[0]=1;path[1]=3;dfs(3,all^2ULL^8ULL,2);*len=size;qsort(paths,size,sizeof(Path),cmp);return paths;}
int main(int argc,char**argv){int lo=atoi(argv[1]),hi=atoi(argv[2]);for(int n=lo;n<=hi;n++){int a,b;Path*S=enumerate(n,n,&a),*L=enumerate(n+1,n,&b);long long count=0,hist[64]={0};int best=100,si=-1,li=-1;
 for(int i=0,j=0;i<a&&j<b;){if(S[i].mask<L[j].mask){i++;continue;}if(S[i].mask>L[j].mask){j++;continue;}int ii=i,jj=j;while(ii<a&&S[ii].mask==S[i].mask)ii++;while(jj<b&&L[jj].mask==L[j].mask)jj++;
 for(int x=i;x<ii;x++){U red[64]={0};for(int k=1;k<n;k++){int u=S[x].p[k-1],v=S[x].p[k];red[u]|=1ULL<<v;red[v]|=1ULL<<u;}
 for(int y=j;y<jj;y++){int keep=0;for(int k=1;k<=n;k++)if(red[L[y].p[k-1]]>>L[y].p[k]&1ULL)keep++;int d=n-1-keep;hist[d]++;count++;if(d<best){best=d;si=x;li=y;}}}i=ii;j=jj;}
 printf("n=%d a=%d b=%d pairs=%lld min=%d hist=",n,a,b,count,best);for(int i=0;i<64;i++)if(hist[i])printf("%d:%lld,",i,hist[i]);puts("");if(si>=0){printf("S:");for(int i=0;i<n;i++)printf("%d,",S[si].p[i]);puts("");printf("L:");for(int i=0;i<=n;i++)printf("%d,",L[li].p[i]);puts("");}fflush(stdout);free(S);free(L);}
}
