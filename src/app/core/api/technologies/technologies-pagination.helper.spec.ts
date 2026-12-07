import { of } from 'rxjs';
import { createTechnologiesCollectionResponse } from '../mocks/technologies.mocks';
import { fetchAllTechnologyPages } from './technologies-pagination.helper';

describe('fetchAllTechnologyPages', () => {
  it('should fetch every technology page and merge them into a single list', (done) => {
    const pageOne = createTechnologiesCollectionResponse({
      data: [{ ...createTechnologiesCollectionResponse().data[0], slug: 'page-one' }],
      pagination: {
        page: 1,
        pageSize: 1,
        totalItems: 2,
        totalPages: 2,
        hasNextPage: true,
        hasPreviousPage: false,
      },
    });
    const pageTwo = createTechnologiesCollectionResponse({
      data: [{ ...createTechnologiesCollectionResponse().data[0], slug: 'page-two' }],
      pagination: {
        page: 2,
        pageSize: 1,
        totalItems: 2,
        totalPages: 2,
        hasNextPage: false,
        hasPreviousPage: true,
      },
    });
    const loadPage = jasmine
      .createSpy('loadPage')
      .and.callFake((page: number) => of(page === 1 ? pageOne : pageTwo));

    fetchAllTechnologyPages(loadPage, 1).subscribe((technologies) => {
      expect(technologies.map((technology) => technology.slug)).toEqual([
        'page-one',
        'page-two',
      ]);
      expect(loadPage).toHaveBeenCalledWith(1, 1);
      expect(loadPage).toHaveBeenCalledWith(2, 1);
      done();
    });
  });

  it('should stop after a single page when there is nothing left to fetch', (done) => {
    const singlePage = createTechnologiesCollectionResponse();
    const loadPage = jasmine.createSpy('loadPage').and.returnValue(of(singlePage));

    fetchAllTechnologyPages(loadPage).subscribe((technologies) => {
      expect(technologies).toEqual(singlePage.data);
      expect(loadPage).toHaveBeenCalledTimes(1);
      done();
    });
  });
});
