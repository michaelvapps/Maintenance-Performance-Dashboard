import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { AlertTriangle, Wrench, DollarSign, Users, TrendingUp, Clock, MapPin, Star, RefreshCw, ChevronUp, ChevronDown, Settings, Save, X } from 'lucide-react';

const PropertyManagementDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [selectedDrillDown, setSelectedDrillDown] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [filters, setFilters] = useState({
    property: 'All',
    region: 'All',
    portfolio: 'All'
  });
  
  // Customizable section titles and colors
  const [sectionSettings, setSectionSettings] = useState({
    techPerformance: {
      title: 'Tech Performance - Weekly Orders',
      color: '#1F2937' // gray-800
    },
    tenantSatisfaction: {
      title: 'Tenant Satisfaction Trend',
      color: '#1F2937'
    },
    workOrderVolume: {
      title: 'Work Order Volume by Property',
      color: '#1F2937'
    },
    riskProperties: {
      title: 'Risk Properties',
      color: '#1F2937'
    },
    techDetails: {
      title: 'Tech Performance Details',
      color: '#1F2937'
    },
    expensiveOrders: {
      title: 'High-Cost Work Orders',
      color: '#1F2937'
    }
  });

  // Mock AppFolio API data structure - replace with actual API calls
  const mockApiData = {
    // Historical data for trend calculations
    historicalMetrics: {
      totalWorkOrders: {
        current: 288,
        lastWeek: 275,
        lastMonth: 257
      },
      avgReturnCalls: {
        current: 3.5,
        lastWeek: 3.8,
        lastMonth: 4.1
      },
      highestCostOrder: {
        current: 2850,
        lastWeek: 2200,
        lastMonth: 2100
      },
      avgTenantRating: {
        current: 4.6,
        lastWeek: 4.5,
        lastMonth: 4.3
      }
    },
    techPerformance: [
      { techId: 'T001', name: 'John Smith', completedOrders: 45, avgTime: 2.5, secondTimeCalls: 3, rating: 4.8, weeklyOrders: 12, property: 'Riverside Towers', region: 'Waterfront', portfolio: 'Luxury' },
      { techId: 'T002', name: 'Sarah Johnson', completedOrders: 38, avgTime: 3.1, secondTimeCalls: 5, rating: 4.6, weeklyOrders: 9, property: 'Sunset Apartments', region: 'Downtown', portfolio: 'Premium' },
      { techId: 'T003', name: 'Mike Chen', completedOrders: 52, avgTime: 2.2, secondTimeCalls: 2, rating: 4.9, weeklyOrders: 14, property: 'Oak Ridge Complex', region: 'Suburbs', portfolio: 'Standard' },
      { techId: 'T004', name: 'Lisa Rodriguez', completedOrders: 41, avgTime: 2.8, secondTimeCalls: 4, rating: 4.7, weeklyOrders: 11, property: 'Pine Valley Homes', region: 'North', portfolio: 'Standard' }
    ],
    workOrderVolume: [
      { property: 'Sunset Apartments', address: '123 Main St', orders: 28, region: 'Downtown', portfolio: 'Premium' },
      { property: 'Oak Ridge Complex', address: '456 Oak Ave', orders: 45, region: 'Suburbs', portfolio: 'Standard' },
      { property: 'Riverside Towers', address: '789 River Rd', orders: 67, region: 'Waterfront', portfolio: 'Luxury' },
      { property: 'Pine Valley Homes', address: '321 Pine St', orders: 23, region: 'North', portfolio: 'Standard' },
      { property: 'Marina Heights', address: '555 Marina Blvd', orders: 34, region: 'Waterfront', portfolio: 'Luxury' },
      { property: 'City Center Plaza', address: '777 Center Ave', orders: 41, region: 'Downtown', portfolio: 'Premium' },
      { property: 'Garden View Estates', address: '890 Garden Way', orders: 19, region: 'Suburbs', portfolio: 'Standard' },
      { property: 'Northpoint Residences', address: '234 North St', orders: 31, region: 'North', portfolio: 'Premium' }
    ],
    expensiveOrders: [
      { orderId: 'WO-2024-1001', property: 'Riverside Towers', cost: 2850, description: 'HVAC System Replacement', tech: 'John Smith', urgent: true, region: 'Waterfront', portfolio: 'Luxury' },
      { orderId: 'WO-2024-1002', property: 'Oak Ridge Complex', cost: 1900, description: 'Plumbing Emergency Repair', tech: 'Mike Chen', urgent: true, region: 'Suburbs', portfolio: 'Standard' },
      { orderId: 'WO-2024-1003', property: 'Sunset Apartments', cost: 1450, description: 'Electrical Panel Upgrade', tech: 'Sarah Johnson', urgent: false, region: 'Downtown', portfolio: 'Premium' }
    ],
    tenantFeedback: [
      { month: 'Jan', avgRating: 4.2, totalReviews: 156, region: 'All', portfolio: 'All' },
      { month: 'Feb', avgRating: 4.5, totalReviews: 142, region: 'All', portfolio: 'All' },
      { month: 'Mar', avgRating: 4.7, totalReviews: 168, region: 'All', portfolio: 'All' },
      { month: 'Apr', avgRating: 4.6, totalReviews: 134, region: 'All', portfolio: 'All' }
    ],
    riskProperties: [
      { property: 'Riverside Towers', riskScore: 85, issues: ['High Maintenance Cost', 'Frequent HVAC Issues'], monthlyOrders: 22, region: 'Waterfront', portfolio: 'Luxury' },
      { property: 'Oak Ridge Complex', riskScore: 72, issues: ['Plumbing Problems', 'Tenant Complaints'], monthlyOrders: 15, region: 'Suburbs', portfolio: 'Standard' }
    ],
    // Detailed drill-down data
    allWorkOrders: [
      { orderId: 'WO-2024-1001', property: 'Riverside Towers', unit: '12A', type: 'HVAC', status: 'Completed', tech: 'John Smith', cost: 2850, date: '2024-09-18', priority: 'High', region: 'Waterfront', portfolio: 'Luxury' },
      { orderId: 'WO-2024-1002', property: 'Oak Ridge Complex', unit: '5B', type: 'Plumbing', status: 'Completed', tech: 'Mike Chen', cost: 1900, date: '2024-09-17', priority: 'Urgent', region: 'Suburbs', portfolio: 'Standard' },
      { orderId: 'WO-2024-1003', property: 'Sunset Apartments', unit: '8C', type: 'Electrical', status: 'In Progress', tech: 'Sarah Johnson', cost: 1450, date: '2024-09-16', priority: 'Medium', region: 'Downtown', portfolio: 'Premium' },
      { orderId: 'WO-2024-1004', property: 'Pine Valley Homes', unit: '3A', type: 'Appliance', status: 'Completed', tech: 'Lisa Rodriguez', cost: 450, date: '2024-09-15', priority: 'Low', region: 'North', portfolio: 'Standard' },
      { orderId: 'WO-2024-1005', property: 'Riverside Towers', unit: '7D', type: 'Painting', status: 'Scheduled', tech: 'John Smith', cost: 320, date: '2024-09-14', priority: 'Low', region: 'Waterfront', portfolio: 'Luxury' },
      { orderId: 'WO-2024-1006', property: 'Oak Ridge Complex', unit: '2F', type: 'Flooring', status: 'Completed', tech: 'Mike Chen', cost: 890, date: '2024-09-13', priority: 'Medium', region: 'Suburbs', portfolio: 'Standard' },
      { orderId: 'WO-2024-1007', property: 'Marina Heights', unit: '4B', type: 'HVAC', status: 'Completed', tech: 'John Smith', cost: 1200, date: '2024-09-12', priority: 'High', region: 'Waterfront', portfolio: 'Luxury' },
      { orderId: 'WO-2024-1008', property: 'City Center Plaza', unit: '9A', type: 'Plumbing', status: 'In Progress', tech: 'Sarah Johnson', cost: 650, date: '2024-09-11', priority: 'Medium', region: 'Downtown', portfolio: 'Premium' }
    ],
    secondTimeCallDetails: [
      { orderId: 'WO-2024-0850', originalDate: '2024-09-10', secondCallDate: '2024-09-15', property: 'Riverside Towers', unit: '12A', issue: 'HVAC not cooling properly after initial repair', tech: 'John Smith', resolution: 'Replaced faulty compressor - original fix insufficient', region: 'Waterfront', portfolio: 'Luxury' },
      { orderId: 'WO-2024-0823', originalDate: '2024-09-08', secondCallDate: '2024-09-14', property: 'Oak Ridge Complex', unit: '9B', issue: 'Sink still leaking after repair attempt', tech: 'Sarah Johnson', resolution: 'Replaced pipe joint - original seal failed', region: 'Suburbs', portfolio: 'Standard' },
      { orderId: 'WO-2024-0798', originalDate: '2024-09-05', secondCallDate: '2024-09-12', property: 'Pine Valley Homes', unit: '4C', issue: 'Electrical outlet still not working', tech: 'Mike Chen', resolution: 'Rewired circuit - deeper electrical issue found', region: 'North', portfolio: 'Standard' },
      { orderId: 'WO-2024-0776', originalDate: '2024-09-03', secondCallDate: '2024-09-10', property: 'Sunset Apartments', unit: '6A', issue: 'Water heater issues persisted', tech: 'Lisa Rodriguez', resolution: 'Replaced heating element - initial diagnosis incorrect', region: 'Downtown', portfolio: 'Premium' }
    ],
    allExpensiveOrders: [
      { orderId: 'WO-2024-1001', property: 'Riverside Towers', cost: 2850, description: 'HVAC System Replacement', tech: 'John Smith', date: '2024-09-18', urgent: true, category: 'HVAC', region: 'Waterfront', portfolio: 'Luxury' },
      { orderId: 'WO-2024-1002', property: 'Oak Ridge Complex', cost: 1900, description: 'Plumbing Emergency Repair', tech: 'Mike Chen', date: '2024-09-17', urgent: true, category: 'Plumbing', region: 'Suburbs', portfolio: 'Standard' },
      { orderId: 'WO-2024-1003', property: 'Sunset Apartments', cost: 1450, description: 'Electrical Panel Upgrade', tech: 'Sarah Johnson', date: '2024-09-16', urgent: false, category: 'Electrical', region: 'Downtown', portfolio: 'Premium' },
      { orderId: 'WO-2024-0992', property: 'Pine Valley Homes', cost: 1200, description: 'Roof Leak Repair', tech: 'John Smith', date: '2024-09-14', urgent: false, category: 'Roofing', region: 'North', portfolio: 'Standard' },
      { orderId: 'WO-2024-0987', property: 'Marina Heights', cost: 980, description: 'Appliance Replacement', tech: 'Lisa Rodriguez', date: '2024-09-12', urgent: false, category: 'Appliance', region: 'Waterfront', portfolio: 'Luxury' },
      { orderId: 'WO-2024-0965', property: 'City Center Plaza', cost: 850, description: 'Flooring Replacement', tech: 'Mike Chen', date: '2024-09-10', urgent: false, category: 'Flooring', region: 'Downtown', portfolio: 'Premium' }
    ],
    tenantRatingDetails: [
      { orderId: 'WO-2024-1001', tenant: 'Alice Johnson', property: 'Riverside Towers', unit: '12A', tech: 'John Smith', rating: 5, feedback: 'Excellent service, very professional', date: '2024-09-18', region: 'Waterfront', portfolio: 'Luxury' },
      { orderId: 'WO-2024-1002', tenant: 'Bob Smith', property: 'Oak Ridge Complex', unit: '5B', tech: 'Mike Chen', rating: 4, feedback: 'Good work, came on time', date: '2024-09-17', region: 'Suburbs', portfolio: 'Standard' },
      { orderId: 'WO-2024-1003', tenant: 'Carol Davis', property: 'Sunset Apartments', unit: '8C', tech: 'Sarah Johnson', rating: 5, feedback: 'Fixed the problem quickly', date: '2024-09-16', region: 'Downtown', portfolio: 'Premium' },
      { orderId: 'WO-2024-1004', tenant: 'David Wilson', property: 'Pine Valley Homes', unit: '3A', tech: 'Lisa Rodriguez', rating: 4, feedback: 'Professional and courteous', date: '2024-09-15', region: 'North', portfolio: 'Standard' },
      { orderId: 'WO-2024-1005', tenant: 'Emma Brown', property: 'Riverside Towers', unit: '7D', tech: 'John Smith', rating: 5, feedback: 'Great attention to detail', date: '2024-09-14', region: 'Waterfront', portfolio: 'Luxury' },
      { orderId: 'WO-2024-1006', tenant: 'Frank Miller', property: 'Oak Ridge Complex', unit: '2F', tech: 'Mike Chen', rating: 3, feedback: 'Took longer than expected', date: '2024-09-13', region: 'Suburbs', portfolio: 'Standard' }
    ]
  };

  // Simulate API call to AppFolio
  const fetchAppFolioData = async () => {
    setLoading(true);
    try {
      // Replace this with actual AppFolio API integration
      // const response = await fetch('https://api.appfolio.com/v1/maintenance_data', {
      //   headers: {
      //     'Authorization': 'Bearer YOUR_API_TOKEN',
      //     'Content-Type': 'application/json'
      //   }
      // });
      // const apiData = await response.json();
      
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setData(mockApiData);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching AppFolio data:', error);
      // Fallback to mock data
      setData(mockApiData);
    } finally {
      setLoading(false);
    }
  };

  const refreshData = () => {
    fetchAppFolioData();
  };

  // Filter data based on selected filters
  const getFilteredData = () => {
    if (!data) return null;

    const filterItem = (item) => {
      const propertyMatch = filters.property === 'All' || item.property === filters.property;
      const regionMatch = filters.region === 'All' || item.region === filters.region;
      const portfolioMatch = filters.portfolio === 'All' || item.portfolio === filters.portfolio;
      return propertyMatch && regionMatch && portfolioMatch;
    };

    return {
      ...data,
      techPerformance: data.techPerformance.filter(filterItem),
      workOrderVolume: data.workOrderVolume.filter(filterItem),
      expensiveOrders: data.expensiveOrders.filter(filterItem),
      riskProperties: data.riskProperties.filter(filterItem),
      allWorkOrders: data.allWorkOrders.filter(filterItem),
      secondTimeCallDetails: data.secondTimeCallDetails.filter(filterItem),
      allExpensiveOrders: data.allExpensiveOrders.filter(filterItem),
      tenantRatingDetails: data.tenantRatingDetails.filter(filterItem)
    };
  };

  // Get unique values for filter options
  const getFilterOptions = () => {
    if (!data) return { properties: [], regions: [], portfolios: [] };

    const allItems = [
      ...data.workOrderVolume,
      ...data.allWorkOrders,
      ...data.expensiveOrders,
      ...data.riskProperties
    ];

    const properties = [...new Set(allItems.map(item => item.property))].filter(Boolean).sort();
    const regions = [...new Set(allItems.map(item => item.region))].filter(Boolean).sort();
    const portfolios = [...new Set(allItems.map(item => item.portfolio))].filter(Boolean).sort();

    return { properties, regions, portfolios };
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      property: 'All',
      region: 'All',
      portfolio: 'All'
    });
  };

  // Handle section settings updates
  const updateSectionSetting = (section, field, value) => {
    setSectionSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  // Predefined color options
  const colorOptions = [
    { name: 'Gray', value: '#1F2937' },
    { name: 'Blue', value: '#1E40AF' },
    { name: 'Green', value: '#059669' },
    { name: 'Purple', value: '#7C2D92' },
    { name: 'Red', value: '#DC2626' },
    { name: 'Orange', value: '#EA580C' },
    { name: 'Teal', value: '#0D9488' },
    { name: 'Pink', value: '#DB2777' }
  ];

  // Calculate percentage change with proper formatting
  const calculateChange = (current, previous) => {
    if (previous === 0) return { percent: 0, isPositive: true };
    const change = ((current - previous) / previous) * 100;
    return {
      percent: Math.abs(change),
      isPositive: change >= 0
    };
  };

  // Format change display with appropriate styling and arrows
  const formatChange = (change, metric = 'general') => {
    const { percent, isPositive } = change;
    
    // For metrics where decrease is good (like return calls), flip the improvement logic
    const isImprovement = metric === 'returnCalls' ? !isPositive : isPositive;
    const colorClass = isImprovement ? 'text-green-600' : 'text-red-600';
    const ArrowIcon = isPositive ? ChevronUp : ChevronDown;
    
    return (
      <span className={`flex items-center text-xs ${colorClass}`}>
        <ArrowIcon className="h-3 w-3 mr-0.5" />
        {percent.toFixed(1)}%
      </span>
    );
  };

  useEffect(() => {
    fetchAppFolioData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No data available</p>
        </div>
      </div>
    );
  }

  const filteredData = getFilteredData();
  const filterOptions = getFilterOptions();

  const totalWorkOrders = filteredData.workOrderVolume.reduce((sum, item) => sum + item.orders, 0);
  const avgReturnCalls = filteredData.techPerformance.length > 0 
    ? filteredData.techPerformance.reduce((sum, tech) => sum + tech.secondTimeCalls, 0) / filteredData.techPerformance.length 
    : 0;
  const highestCostOrder = filteredData.expensiveOrders.length > 0 
    ? Math.max(...filteredData.expensiveOrders.map(order => order.cost)) 
    : 0;

  // Get historical metrics and calculate changes
  const historical = data.historicalMetrics;
  const workOrderWeeklyChange = calculateChange(totalWorkOrders, historical.totalWorkOrders.lastWeek);
  const workOrderMonthlyChange = calculateChange(totalWorkOrders, historical.totalWorkOrders.lastMonth);
  
  const returnCallsWeeklyChange = calculateChange(avgReturnCalls, historical.avgReturnCalls.lastWeek);
  const returnCallsMonthlyChange = calculateChange(avgReturnCalls, historical.avgReturnCalls.lastMonth);
  
  const costWeeklyChange = calculateChange(highestCostOrder, historical.highestCostOrder.lastWeek);
  const costMonthlyChange = calculateChange(highestCostOrder, historical.highestCostOrder.lastMonth);
  
  const ratingWeeklyChange = calculateChange(historical.avgTenantRating.current, historical.avgTenantRating.lastWeek);
  const ratingMonthlyChange = calculateChange(historical.avgTenantRating.current, historical.avgTenantRating.lastMonth);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  const Card = ({ children, className = "", onClick = null }) => (
    <div 
      className={`bg-white rounded-lg shadow-md border border-gray-200 ${onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );

  const CardHeader = ({ children, className = "" }) => (
    <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>
      {children}
    </div>
  );

  const CardContent = ({ children, className = "" }) => (
    <div className={`px-6 py-4 ${className}`}>
      {children}
    </div>
  );

  const DrillDownModal = ({ type, onClose }) => {
    const getDrillDownData = () => {
      switch (type) {
        case 'workOrders':
          return {
            title: 'All Work Orders Details',
            data: filteredData.allWorkOrders,
            columns: ['Order ID', 'Property', 'Unit', 'Type', 'Tech', 'Cost', 'Status', 'Priority', 'Date']
          };
        case 'secondCalls':
          return {
            title: 'Return Calls - Issue Not Resolved First Visit',
            data: filteredData.secondTimeCallDetails,
            columns: ['Order ID', 'Property', 'Unit', 'Issue', 'Tech', 'Original Date', 'Return Call Date', 'Resolution']
          };
        case 'expensiveOrders':
          return {
            title: 'Expensive Work Orders (All)',
            data: filteredData.allExpensiveOrders,
            columns: ['Order ID', 'Property', 'Description', 'Tech', 'Cost', 'Category', 'Date', 'Priority']
          };
        case 'tenantRatings':
          return {
            title: 'Tenant Rating Details',
            data: filteredData.tenantRatingDetails,
            columns: ['Order ID', 'Tenant', 'Property', 'Unit', 'Tech', 'Rating', 'Feedback', 'Date']
          };
        default:
          return { title: '', data: [], columns: [] };
      }
    };

    const { title, data: tableData, columns } = getDrillDownData();

    const renderTableRow = (item, index) => {
      switch (type) {
        case 'workOrders':
          return (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium text-blue-600">{item.orderId}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{item.property}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.unit}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.type}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.tech}</td>
              <td className="px-4 py-3 text-sm font-medium text-green-600">${item.cost}</td>
              <td className="px-4 py-3 text-sm">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  item.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                  item.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-blue-100 text-blue-800'
                }`}>
                  {item.status}
                </span>
              </td>
              <td className="px-4 py-3 text-sm">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  item.priority === 'High' || item.priority === 'Urgent' ? 'bg-red-100 text-red-800' : 
                  item.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-gray-100 text-gray-800'
                }`}>
                  {item.priority}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.date}</td>
            </tr>
          );
        case 'secondCalls':
          return (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium text-blue-600">{item.orderId}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{item.property}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.unit}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.issue}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.tech}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.originalDate}</td>
              <td className="px-4 py-3 text-sm text-red-600 font-medium">{item.secondCallDate}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.resolution}</td>
            </tr>
          );
        case 'expensiveOrders':
          return (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium text-blue-600">{item.orderId}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{item.property}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.description}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.tech}</td>
              <td className="px-4 py-3 text-sm font-bold text-green-600">${item.cost.toLocaleString()}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.category}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.date}</td>
              <td className="px-4 py-3 text-sm">
                {item.urgent && (
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                    Urgent
                  </span>
                )}
              </td>
            </tr>
          );
        case 'tenantRatings':
          return (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium text-blue-600">{item.orderId}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{item.tenant}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.property}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.unit}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.tech}</td>
              <td className="px-4 py-3 text-sm">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                  <span className={`font-medium ${
                    item.rating >= 4 ? 'text-green-600' : 
                    item.rating >= 3 ? 'text-yellow-600' : 
                    'text-red-600'
                  }`}>
                    {item.rating}
                  </span>
                </div>
              </td>
              <td className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate">{item.feedback}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{item.date}</td>
            </tr>
          );
        default:
          return null;
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-6xl max-h-[80vh] w-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="p-6 overflow-auto max-h-[60vh]">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    {columns.map((column, index) => (
                      <th 
                        key={index}
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {tableData.map((item, index) => renderTableRow(item, index))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                Showing {tableData.length} records
              </p>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const FilterBar = () => (
    <div className="bg-white shadow-sm border-b border-gray-200 mb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Filter by:</span>
          </div>
          
          {/* Property Filter */}
          <div className="flex items-center space-x-2">
            <label className="text-xs font-medium text-gray-600">Property:</label>
            <select
              value={filters.property}
              onChange={(e) => handleFilterChange('property', e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Properties</option>
              {filterOptions.properties.map(property => (
                <option key={property} value={property}>{property}</option>
              ))}
            </select>
          </div>

          {/* Region Filter */}
          <div className="flex items-center space-x-2">
            <label className="text-xs font-medium text-gray-600">Region:</label>
            <select
              value={filters.region}
              onChange={(e) => handleFilterChange('region', e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Regions</option>
              {filterOptions.regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>

          {/* Portfolio Filter */}
          <div className="flex items-center space-x-2">
            <label className="text-xs font-medium text-gray-600">Portfolio:</label>
            <select
              value={filters.portfolio}
              onChange={(e) => handleFilterChange('portfolio', e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-3 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="All">All Portfolios</option>
              {filterOptions.portfolios.map(portfolio => (
                <option key={portfolio} value={portfolio}>{portfolio}</option>
              ))}
            </select>
          </div>

          {/* Clear Filters Button */}
          {(filters.property !== 'All' || filters.region !== 'All' || filters.portfolio !== 'All') && (
            <button
              onClick={clearAllFilters}
              className="text-sm px-3 py-1 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition-colors"
            >
              Clear Filters
            </button>
          )}

          {/* Active Filter Indicators */}
          <div className="flex items-center space-x-2 ml-auto">
            {filters.property !== 'All' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {filters.property}
                <button
                  onClick={() => handleFilterChange('property', 'All')}
                  className="ml-1 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            )}
            {filters.region !== 'All' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {filters.region}
                <button
                  onClick={() => handleFilterChange('region', 'All')}
                  className="ml-1 text-green-600 hover:text-green-800"
                >
                  ×
                </button>
              </span>
            )}
            {filters.portfolio !== 'All' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {filters.portfolio}
                <button
                  onClick={() => handleFilterChange('portfolio', 'All')}
                  className="ml-1 text-purple-600 hover:text-purple-800"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const SettingsModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl max-h-[80vh] w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Customize Dashboard Sections</h2>
          <button
            onClick={() => setShowSettings(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6 overflow-auto max-h-[60vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(sectionSettings).map(([key, settings]) => (
              <div key={key} className="border rounded-lg p-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Section: {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </label>
                  <input
                    type="text"
                    value={settings.title}
                    onChange={(e) => updateSectionSetting(key, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Section title"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title Color
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => updateSectionSetting(key, 'color', color.value)}
                        className={`w-full h-10 rounded-md border-2 flex items-center justify-center text-white text-xs font-medium ${
                          settings.color === color.value ? 'border-gray-900' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color.value }}
                      >
                        {settings.color === color.value && '✓'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  Preview: <span style={{ color: settings.color, fontWeight: '500' }}>{settings.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-end">
            <button
              onClick={() => setShowSettings(false)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Property Management Dashboard</h1>
              <p className="text-sm text-gray-500">Last updated: {lastUpdated.toLocaleString()}</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowSettings(true)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <Settings className="h-4 w-4 mr-2" />
                Customize
              </button>
              <button
                onClick={refreshData}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Data
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Bar */}
      <FilterBar />

      {/* Main Dashboard */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Compact KPI Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card 
            className="bg-white border-gray-200" 
            onClick={() => setSelectedDrillDown('workOrders')}
          >
            <CardContent className="flex items-center py-3 px-4">
              <div className="flex-shrink-0">
                <Wrench className="h-5 w-5 text-blue-600" />
              </div>
              <div className="ml-3 flex-1">
                <div className="text-xs font-medium text-gray-600">Total Work Orders</div>
                <div className="text-lg font-bold text-gray-900">{totalWorkOrders}</div>
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-1">Week:</span>
                    {formatChange(workOrderWeeklyChange)}
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-1">Month:</span>
                    {formatChange(workOrderMonthlyChange)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="bg-white border-gray-200"
            onClick={() => setSelectedDrillDown('secondCalls')}
          >
            <CardContent className="flex items-center py-3 px-4">
              <div className="flex-shrink-0">
                <RefreshCw className="h-5 w-5 text-orange-600" />
              </div>
              <div className="ml-3 flex-1">
                <div className="text-xs font-medium text-gray-600">Return Calls (Unresolved)</div>
                <div className="text-lg font-bold text-gray-900">{avgReturnCalls.toFixed(1)}</div>
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-1">Week:</span>
                    {formatChange(returnCallsWeeklyChange, 'returnCalls')}
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-1">Month:</span>
                    {formatChange(returnCallsMonthlyChange, 'returnCalls')}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="bg-white border-gray-200"
            onClick={() => setSelectedDrillDown('expensiveOrders')}
          >
            <CardContent className="flex items-center py-3 px-4">
              <div className="flex-shrink-0">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div className="ml-3 flex-1">
                <div className="text-xs font-medium text-gray-600">Highest Cost Order</div>
                <div className="text-lg font-bold text-gray-900">${highestCostOrder.toLocaleString()}</div>
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-1">Week:</span>
                    {formatChange(costWeeklyChange)}
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-1">Month:</span>
                    {formatChange(costMonthlyChange)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="bg-white border-gray-200"
            onClick={() => setSelectedDrillDown('tenantRatings')}
          >
            <CardContent className="flex items-center py-3 px-4">
              <div className="flex-shrink-0">
                <Star className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="ml-3 flex-1">
                <div className="text-xs font-medium text-gray-600">Avg Tenant Rating</div>
                <div className="text-lg font-bold text-gray-900">{historical.avgTenantRating.current}</div>
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-1">Week:</span>
                    {formatChange(ratingWeeklyChange)}
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-1">Month:</span>
                    {formatChange(ratingMonthlyChange)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Tech Performance Chart */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-medium" style={{ color: sectionSettings.techPerformance.color }}>
                {sectionSettings.techPerformance.title}
              </h3>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={filteredData.techPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="weeklyOrders" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Tenant Feedback Trend */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-medium" style={{ color: sectionSettings.tenantSatisfaction.color }}>
                {sectionSettings.tenantSatisfaction.title}
              </h3>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={filteredData.tenantFeedback}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[3, 5]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="avgRating" stroke="#10B981" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Property Volume and Risk Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Work Order Volume by Property */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <h3 className="text-lg font-medium" style={{ color: sectionSettings.workOrderVolume.color }}>
                {sectionSettings.workOrderVolume.title}
              </h3>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={filteredData.workOrderVolume}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="property" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#8B5CF6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Risk Properties */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-medium" style={{ color: sectionSettings.riskProperties.color }}>
                {sectionSettings.riskProperties.title}
              </h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredData.riskProperties.map((property, index) => (
                  <div key={index} className="border-l-4 border-red-500 pl-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium text-gray-900">{property.property}</div>
                      <div className="flex items-center">
                        <AlertTriangle className="h-4 w-4 text-red-500 mr-1" />
                        <span className="text-sm font-bold text-red-600">{property.riskScore}</span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {property.monthlyOrders} orders/month
                    </div>
                    <div className="text-xs text-red-600 mt-1">
                      {property.issues.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Tables Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tech Performance Details */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-medium" style={{ color: sectionSettings.techDetails.color }}>
                {sectionSettings.techDetails.title}
              </h3>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tech</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Orders</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg Time</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Return Calls</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredData.techPerformance.map((tech, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{tech.name}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{tech.completedOrders}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{tech.avgTime}h</td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Star className="h-3 w-3 text-yellow-400 mr-1" />
                            {tech.rating}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            tech.secondTimeCalls <= 2 ? 'bg-green-100 text-green-800' : 
                            tech.secondTimeCalls <= 4 ? 'bg-yellow-100 text-yellow-800' : 
                            'bg-red-100 text-red-800'
                          }`}>
                            {tech.secondTimeCalls}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Expensive Work Orders */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-medium" style={{ color: sectionSettings.expensiveOrders.color }}>
                {sectionSettings.expensiveOrders.title}
              </h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredData.expensiveOrders.map((order, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm font-medium text-gray-900">{order.orderId}</div>
                      <div className="flex items-center">
                        <DollarSign className="h-4 w-4 text-green-600 mr-1" />
                        <span className="text-lg font-bold text-gray-900">${order.cost.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 mb-1">{order.description}</div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {order.property}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        {order.tech}
                      </div>
                    </div>
                    {order.urgent && (
                      <div className="mt-2">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                          Urgent
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Settings Modal */}
      {showSettings && <SettingsModal />}

      {/* Drill-down Modal */}
      {selectedDrillDown && (
        <DrillDownModal 
          type={selectedDrillDown} 
          onClose={() => setSelectedDrillDown(null)}
        />
      )}
    </div>
  );
};

export default PropertyManagementDashboard;