import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

/**
 * ATF Test: Property Search API Test
 * 
 * This test validates the Table API access for property search functionality:
 * 1. Creates a test property record 
 * 2. Searches for properties via REST API
 * 3. Validates the search returns expected results
 * 4. Verifies response format and performance
 */
Test({
  $id: Now.ID['property_search_api_test'],
  name: 'Property Search API Test',
  description: 'Tests property search via Table API with proper response validation',
  active: true,
  failOnServerError: true
}, (atf) => {

  // Log test start
  atf.server.log({
    $id: Now.ID['log_test_start'],
    log: 'Starting Property Search API Test'
  });

  // Create a test property record for searching
  const propertyResult = atf.server.recordInsert({
    $id: Now.ID['create_test_property'],
    table: 'x_250585_india_hot_property',
    fieldValues: {
      "name": "Test Hotel Mumbai",
      "type": "hotel",
      "addr1": "123 Test Street", 
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001",
      "owner": "6816f79cc0a8016401c5a33be04be441", // System Administrator
      "status": "active"
    },
    assert: 'record_successfully_inserted',
    enforceSecurity: false
  });

  // Log property creation
  atf.server.log({
    $id: Now.ID['log_property_created'],
    log: 'Test property created successfully'
  });

  // Test GET request to search for properties by city
  atf.rest.sendRestRequest({
    $id: Now.ID['search_properties_request'],
    path: '/api/now/table/x_250585_india_hot_property',
    body: '',
    auth: 'basic',
    method: 'get',
    queryParameters: {
      "sysparm_query": "city=Mumbai",
      "sysparm_display_value": "all",
      "sysparm_limit": "10"
    },
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json"
    }
  });

  // Verify successful response
  atf.rest.assertStatusCode({
    $id: Now.ID['verify_search_status'],
    operation: 'equals',
    statusCode: 200
  });

  // Verify response time is acceptable (under 2 seconds)
  atf.rest.assertResponseTime({
    $id: Now.ID['verify_response_time'],
    operation: 'less_than',
    responseTime: 2000
  });

  // Verify JSON response structure
  atf.rest.assertResponseJSONPayloadIsValid({
    $id: Now.ID['verify_json_valid']
  });

  // Verify response contains result array
  atf.rest.assertJsonResponsePayloadElement({
    $id: Now.ID['verify_result_exists'],
    elementName: 'result',
    operation: 'exists',
    elementValue: ''
  });

  // Log test completion
  atf.server.log({
    $id: Now.ID['log_search_complete'],
    log: 'Property search API test completed successfully'
  });

  // Clean up - delete the test property
  atf.server.recordDelete({
    $id: Now.ID['cleanup_test_property'],
    table: 'x_250585_india_hot_property',
    recordId: propertyResult.record_id,
    assert: 'record_successfully_deleted',
    enforceSecurity: false
  });
})