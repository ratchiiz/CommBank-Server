using Xunit;
using Moq;
using CommBank.Controllers;
using CommBank.Services;
using CommBank.Models;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Threading.Tasks;
using System;

namespace CommBank.Tests;

public class GoalControllerTests
{
    private readonly Mock<IGoalService> _mockGoalService;
    private readonly GoalController _controller;

    public GoalControllerTests()
    {
        _mockGoalService = new Mock<IGoalService>();
        _controller = new GoalController(_mockGoalService.Object);
    }

    [Fact]
    public async Task GetGoalsForUser_ShouldReturnOk_WhenUserHasGoals()
    {
        // Arrange
        var userId = "testUser123";
        var goals = new List<Goal>
        {
            new Goal { Id = "goal1", UserId = userId, Name = "Vacation Fund" },
            new Goal { Id = "goal2", UserId = userId, Name = "New Car" }
        };

        _mockGoalService.Setup(service => service.GetGoalsForUserAsync(userId))
            .ReturnsAsync(goals);

        // Act
        var result = await _controller.GetGoalsForUser(userId);

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result);
        var returnedGoals = Assert.IsAssignableFrom<IEnumerable<Goal>>(okResult.Value);
        Assert.Equal(2, new List<Goal>(returnedGoals).Count);
    }

    [Fact]
    public async Task GetGoalsForUser_ShouldReturnOkWithEmptyList_WhenUserHasNoGoals()
    {
        // Arrange
        var userId = "testUserWithoutGoals";
        var emptyList = new List<Goal>();

        _mockGoalService.Setup(service => service.GetGoalsForUserAsync(userId))
            .ReturnsAsync(emptyList);

        // Act
        var result = await _controller.GetGoalsForUser(userId);

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result);
        var returnedGoals = Assert.IsAssignableFrom<IEnumerable<Goal>>(okResult.Value);
        Assert.Empty(returnedGoals);
    }

    [Fact]
    public async Task GetGoalsForUser_ShouldReturnBadRequest_WhenUserIdIsNull()
    {
        // Arrange
        string userId = null;

        // Act
        var result = await _controller.GetGoalsForUser(userId);

        // Assert
        var badRequestResult = Assert.IsType<BadRequestObjectResult>(result);
        Assert.Equal("User ID cannot be null or empty.", badRequestResult.Value);
    }

    [Fact]
    public async Task GetGoalsForUser_ShouldReturn500InternalServerError_WhenServiceThrowsException()
    {
        // Arrange
        var userId = "testUserError";
        _mockGoalService.Setup(service => service.GetGoalsForUserAsync(userId))
            .ThrowsAsync(new Exception("Database connection failed"));

        // Act
        var result = await _controller.GetGoalsForUser(userId);

        // Assert
        var statusCodeResult = Assert.IsType<ObjectResult>(result);
        Assert.Equal(500, statusCodeResult.StatusCode);
        Assert.Equal("An internal server error occurred.", statusCodeResult.Value);
    }
}