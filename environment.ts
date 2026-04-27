import { SourceResource, SourcesResponse } from './sources-response';
import { LogoDevApi } from '../../shared/infrastructure/logo-dev-api';
import { Source } from '../domain/model/source.entity';

/**
 * Maps source resources from the news API into Source domain entities.
 */
export class SourceAssembler {
  /** Shared logo provider used to enrich source entities while mapping. */
  static logoApi: LogoDevApi;

  /**
   * Configures the logo provider dependency for static mapping operations.
   *
   * @param logoApi - Service used to build source logo URLs.
   */
  static withLogoApi(logoApi: LogoDevApi) {
    this.logoApi = logoApi;
    return this;
  }

  /**
   * Converts a provider resource into a Source entity.
   *
   * @param resource - Raw source object returned by the provider.
   */
  static toEntityFromResource(resource: SourceResource): Source {
    return {
      id: resource.id,
      name: resource.name,
      url: resource.url || '',
      urlToLogo: this.logoApi.getUrlToLogo(resource.url),
    };
  }

  /**
   * Converts a sources response payload into Source entities.
   *
   * @param response - Provider response with source resources.
   */
  static toEntitiesFromResponse(response: SourcesResponse): Source[] {
    return response.sources.map((source) => this.toEntityFromResource(source));
  }
}
