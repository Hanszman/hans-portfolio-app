import { EMPTY, Observable, expand, reduce } from 'rxjs';
import {
  TechnologiesCollectionResponse,
  TechnologyCollectionItemResponse,
} from './technologies.types';

export const fetchAllTechnologyPages = (
  loadPage: (page: number, pageSize: number) => Observable<TechnologiesCollectionResponse>,
  pageSize = 100,
): Observable<readonly TechnologyCollectionItemResponse[]> =>
  loadPage(1, pageSize).pipe(
    expand((response) =>
      response.pagination.page < response.pagination.totalPages
        ? loadPage(response.pagination.page + 1, pageSize)
        : EMPTY,
    ),
    reduce<TechnologiesCollectionResponse, TechnologyCollectionItemResponse[]>(
      (accumulated, response) => [...accumulated, ...response.data],
      [],
    ),
  );
