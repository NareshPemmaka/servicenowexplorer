import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import searchPage from '../../client/search.html'

export const property_search_page = UiPage({
    $id: Now.ID['property_search_page'], 
    endpoint: 'x_250585_india_hot_search.do',
    description: 'Property search and discovery page with filters and map view',
    category: 'general',
    html: searchPage,
    direct: true
})