var app = angular.module('campus360',[]);

app.controller("dashboardcontroller",function($scope){


    $scope.collegename="FISAT";
    $scope.totalstudent="1500";
    $scope.totalfaculty="80";
    console.log("dashboard controller is loaded");
});

