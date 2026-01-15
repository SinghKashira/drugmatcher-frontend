import { Component, OnInit } from '@angular/core';
import { SearchLogService } from 'src/app/services/search-log';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: false,
})
export class SearchPage implements OnInit {

  searchText = '';
  //searches$ = this.searchService.getRecentSearches();
  searches:any;
  drug:any[] = [];

  constructor(
    private searchService: SearchLogService
  ) { }

  ngOnInit() {
   // console.log("searches$ >> ",this.searches);
    this.searches = this.searchService.getRecentSearches();
    this.searches.subscribe((searches:any) => {
     // console.log("combinedResults >> ",searches);
      this.drug = this.combineResults(searches);
        console.log("combinedResults >> ",this.drug);
    });
  }

  combineResults(logs: any[]) {
    return logs
      .map((log: any) => {
        let results = log?.payload?.results;
  
        // 🔒 Normalize results to array
        if (!Array.isArray(results)) {
          if (typeof results === 'string') {
            try {
              results = JSON.parse(results);
            } catch {
              results = [];
            }
          } else if (results && typeof results === 'object') {
            results = [results];
          } else {
            results = [];
          }
        }
  
        return results.map((result: any) => ({
          ...result,
          createdAt: log.createdAt
        }));
      })
      .reduce((acc: any[], curr: any[]) => acc.concat(curr), []);
  }
  

  formatConfidence(score: number): string {
    return `${Math.round(score * 100)}%`;
  }


  expandedIndexes: Set<number> = new Set();

toggleView(index: number) {
  if (this.expandedIndexes.has(index)) {
    this.expandedIndexes.delete(index);
  } else {
    this.expandedIndexes.add(index);
  }
}

  isExpanded(index: number): boolean {
    return this.expandedIndexes.has(index);
  }
  

  async onSearch() {
    if (!this.searchText.trim()) return;

   // await this.searchService.saveLog(this.searchText);
    this.searchText = '';
  }

}
